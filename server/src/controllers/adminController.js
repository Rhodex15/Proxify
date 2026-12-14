import Post from "../models/post.js";
import Report from "../models/report.js";

export async function getPendingReports(req, res, next) {
    try {
        // 1. Find posts awaiting moderation
        const posts = await Post.find({
            moderationStatus: "pending_review"
        })
            .populate("author", "username")
            .sort({ updatedAt: -1 })
            .limit(50);

        // 2. Handle an empty moderation queue
        if (posts.length === 0) {
            return res.status(200).json({
                message: "No posts awaiting moderation",
                count: 0,
                data: []
            });
        }

        // 3. Get the IDs of the flagged posts
        const postIds = posts.map(post => post._id);

        // 4. Retrieve reports associated with those posts
        const reports = await Report.find({
            post: { $in: postIds }
        })
            .populate("user", "username")
            .sort({ createdAt: -1 });

        // 5. Group reports by post ID
        const reportsByPost = {};

        for (const report of reports) {
            const postId = report.post.toString();

            if (!reportsByPost[postId]) {
                reportsByPost[postId] = [];
            }

            reportsByPost[postId].push(report);
        }

        // 6. Attach reports to their respective posts
        const results = posts.map(post => ({
            ...post.toObject(),
            reports: reportsByPost[post._id.toString()] || []
        }));

        return res.status(200).json({
            message: "Pending moderation posts retrieved successfully",
            count: results.length,
            data: results
        });

    } catch (error) {
        next(error);
    }
}

export async function getReportDetails(req, res, next) {
    try {
        const { id } = req.params;

        const post = await Post.findOne({
            _id: id,
            moderationStatus: "pending_review"
        }).populate("author", "username");

        if (!post) {
            return res.status(404).json({
                message: "Reported post not found"
            });
        }

        const reports = await Report.find({ post: post._id })
            .populate("user", "username")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Report details retrieved successfully",
            data: {
                post,
                reports
            }
        });

    } catch (error) {
        next(error);
    }
};

import Post from "../models/post.js";

export async function moderatePost(req, res, next) {
    try {
        const { id } = req.params;
        const { decision, reason } = req.validatedModeration;

        const post = await Post.findOne({
            _id: id,
            moderationStatus: "pending_review"
        });

        if (!post) {
            return res.status(404).json({
                message: "Post not found or already reviewed"
            });
        }

        post.moderationStatus = "reviewed";
        post.moderationReason = reason;
        post.moderatedBy = req.user.id;
        post.moderatedAt = new Date();

        if (decision === "approve") {
            post.hidden = false;
        } else {
            post.hidden = true;
        }

        await post.save();

        return res.status(200).json({
            message: `Post ${decision === "approve" ? "approved" : "hidden"} successfully`,
            data: post
        });

    } catch (error) {
        next(error);
    }
}
