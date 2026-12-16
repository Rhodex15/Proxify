import Post from "../models/post.js";
import ExternalEvent from "../models/externalEvent.js";

export async function getNearbyMapData(req, res, next) {
    try {
        const { longitude, latitude, radius } =
            req.validatedMapQuery;

        const maxDistance = radius * 1000;

        const coordinates = [longitude, latitude];

        const twentyFourHoursAgo = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        );

        // Query 1: Community posts
        const communityPostsPromise = Post.find({
            hidden: false,
            expiresAt: { $gt: new Date() },
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates
                    },
                    $maxDistance: maxDistance
                }
            }
        })
            .select(
                "author category text imageUrl location confirmCount reportCount createdAt expiresAt"
            )
            .populate("author", "username")
            .limit(50)
            .lean();

        // Query 2: External events
        const externalEventsPromise = ExternalEvent.find({
            occurredAt: { $gte: twentyFourHoursAgo },
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates
                    },
                    $maxDistance: maxDistance
                }
            }
        })
            .select(
                "source externalId category title description location occurredAt sourceUrl fetchedAt metadata"
            )
            .limit(50)
            .lean();

        // Execute both queries concurrently
        const [communityPosts, externalEvents] =
            await Promise.all([
                communityPostsPromise,
                externalEventsPromise
            ]);

        return res.status(200).json({
            message: "Nearby information retrieved successfully",
            search: {
                longitude,
                latitude,
                radius
            },
            data: {
                communityPosts,
                externalEvents
            },
            counts: {
                communityPosts: communityPosts.length,
                externalEvents: externalEvents.length,
                total: communityPosts.length + externalEvents.length
            }
        });

    } catch (error) {
        next(error);
    }
}
