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
