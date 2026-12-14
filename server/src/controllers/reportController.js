import mongoose from "mongoose";
import Post from "../models/post.js";
import Report from "../models/report.js";

const REPORT_THRESHOLD = 3;

export async function reportPost(req, res, next) {
    const session = await mongoose.startSession();

    try {
        const postId = req.params.id;
        const userId = req.user.id;
        const { reason } = req.validatedReport;

        await session.withTransaction(async () => {

            // 1. Find the post
            const post = await Post.findOne({
                _id: postId,
                hidden: false,
                expiresAt: { $gt: new Date() }
            }).session(session);

            if (!post) {
                const error = new Error("Post not found or unavailable");
                error.statusCode = 404;
                throw error;
            }

            // 2. Prevent self-reporting
            if (post.author.toString() === userId.toString()) {
                const error = new Error("You cannot report your own post");
                error.statusCode = 403;
                throw error;
            }

            // 3. Create the report
            await Report.create([{
                post: postId,
                user: userId,
                reason
            }], { session });

            // 4. Increment the report count
            const updatedPost = await Post.findOneAndUpdate(
                {
                    _id: postId,
                    hidden: false,
                    expiresAt: { $gt: new Date() }
                },
                {
                    $inc: { reportCount: 1 }
                },
                {
                    new: true,
                    session
                }
            );

            if (!updatedPost) {
                throw new Error("Could not update report count");
            }

            // 5. Check whether the moderation threshold is reached
            if (
                updatedPost.reportCount >= REPORT_THRESHOLD &&
                updatedPost.moderationStatus !== "pending_review"
            ) {
                await Post.updateOne(
                    { _id: postId },
                    {
                        $set: {
                            moderationStatus: "pending_review"
                        }
                    },
                    { session }
                );
            }
        });

        return res.status(201).json({
            message: "Post reported successfully"
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already reported this post"
            });
        }

        next(error);

    } finally {
        await session.endSession();
    }
}


export async function removeReport(req, res, next) {
    const session = await mongoose.startSession();

    try {
        const postId = req.params.id;
        const userId = req.user.id;

        await session.withTransaction(async () => {

            // 1. Find and delete the user's report
            const report = await Report.findOneAndDelete({
                post: postId,
                user: userId
            }, { session });

            if (!report) {
                const error = new Error(
                    "You have not reported this post"
                );
                error.statusCode = 404;
                throw error;
            }

            // 2. Decrement the report count
            const result = await Post.updateOne(
                {
                    _id: postId,
                    reportCount: { $gt: 0 }
                },
                {
                    $inc: { reportCount: -1 }
                },
                { session }
            );

            if (result.modifiedCount !== 1) {
                throw new Error("Could not update report count");
            }
        });

        return res.status(200).json({
            message: "Report removed successfully"
        });

    } catch (error) {
        next(error);

    } finally {
        await session.endSession();
    }
}

