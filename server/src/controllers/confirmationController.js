import mongoose from "mongoose";
import Post from '../models/post.js';
import Confirmation from "../models/confirmation.js";

export async function confirmPost(req, res, next) {
    const session = await mongoose.startSession();

    try {
        const postId = req.params.id;
        const userId = req.user.id;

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

            // 2. Prevent self-confirmation
            if (post.author.toString() === userId.toString()) {
                const error = new Error("You cannot confirm your own post");
                error.statusCode = 403;
                throw error;
            }

            // 3. Create the confirmation
            await Confirmation.create([{
                post: postId,
                user: userId
            }], { session });

            // 4. Increment the confirmation counter
            const result = await Post.updateOne(
                {
                    _id: postId,
                    hidden: false,
                    expiresAt: { $gt: new Date() }
                },
                {
                    $inc: { confirmCount: 1 }
                },
                { session }
            );

            if (result.modifiedCount !== 1) {
                throw new Error("Could not update confirmation count");
            }
        });

        return res.status(201).json({
            message: "Post confirmed successfully"
        });

    } catch (error) {
        // Duplicate confirmation
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You have already confirmed this post"
            });
        }

        next(error);

    } finally {
        await session.endSession();
    }
}


export async function removeConfirmation(req, res, next) {
    const session = await mongoose.startSession();

    try {
        const postId = req.params.id;
        const userId = req.user.id;

        await session.withTransaction(async () => {

            // 1. Find and delete the user's confirmation
            const confirmation = await Confirmation.findOneAndDelete({
                post: postId,
                user: userId
            }, { session });

            if (!confirmation) {
                const error = new Error(
                    "You have not confirmed this post"
                );
                error.statusCode = 404;
                throw error;
            }

            // 2. Decrease the confirmation count
            const result = await Post.updateOne(
                {
                    _id: postId,
                    confirmCount: { $gt: 0 }
                },
                {
                    $inc: { confirmCount: -1 }
                },
                { session }
            );

            if (result.modifiedCount !== 1) {
                throw new Error("Could not update confirmation count");
            }
        });

        return res.status(200).json({
            message: "Confirmation removed successfully"
        });

    } catch (error) {
        next(error);

    } finally {
        await session.endSession();
    }
}
