import mongoose from "mongoose";
import Post from "../models/post.js";
import Confirmation from "../models/confirmation.js";
import Report from "../models/report.js";

export async function createPost(req, res, next) {
    try {
        const { category, text, imageUrl, location } = req.validatedPost;

        const author = req.user.id

        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

        const post = await Post.create({
            author,
            category,
            text,
            imageUrl,
            location,
            expiresAt
        });

        console.log("Post created successfully")
        return res.status(201).json({
            message: "Post created successfully",
            post: post
        })
    }
    catch(error){
        console.error("Failed to create task:", error);
        next(error);
    };   
}
export async function getNearbyPosts(req, res, next){
    try{
        const { longitude, latitude, radius } = req.validatedNearbyQuery;
        const posts =  await Post.find({
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [longitude, latitude]
                    },
                    $maxDistance: radius * 1000
                }
            },
            hidden: false,
            expiresAt: { $gt: new Date() }
        }).limit(50);
        return res.status(200).json({
            message: "Nearby posts retrieved successfully",
            count: posts.length,
            data: posts
        });
    }
    catch(error){
        next(error);
    }
}

export async function updatePost(req, res, next) {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Find a post belonging to the authenticated user
        const post = await Post.findOne({
            _id: id,
            author: userId,
            hidden: false,
            expiresAt: { $gt: new Date() }
        });

        if (!post) {
            return res.status(404).json({
                message: "Post not found or you are not authorized to edit it"
            });
        }

        // Apply only validated fields
        post.set(req.validatedPost);

        // Save changes
        await post.save();

        return res.status(200).json({
            message: "Post updated successfully",
            data: post
        });

    } catch (error) {
        next(error);
    }
}

export async function deletePost(req, res, next) {
    const session = await mongoose.startSession();

    try {
        const { id } = req.params;
        const userId = req.user.id;

        await session.withTransaction(async () => {

            // 1. Find and delete the post if the user owns it
            const post = await Post.findOneAndDelete({
                _id: id,
                author: userId
            }).session(session);

            if (!post) {
                const error = new Error(
                    "Post not found or you are not authorized to delete it"
                );
                error.statusCode = 404;
                throw error;
            }

            // 2. Delete all confirmations associated with the post
            await Confirmation.deleteMany({
                post: post._id
            }).session(session);

            // 3. Delete all reports associated with the post
            await Report.deleteMany({
                post: post._id
            }).session(session);

        });

        return res.status(200).json({
            message: "Post and associated records deleted successfully"
        });

    } catch (error) {
        next(error);
    } finally {
        await session.endSession();
    }
}