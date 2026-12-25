import Post from "../models/post.js";
import ExternalEvent from "../models/externalEvent.js";

export const getNearbyMapData = async (req, res) => {
    try {
        const { west, south, east, north } = req.mapBounds;

        // Create a GeoJSON polygon representing the visible map area
        const visibleArea = {
            type: "Polygon",
            coordinates: [[
                [west, south],
                [east, south],
                [east, north],
                [west, north],
                [west, south]
            ]]
        };

        // Only show recent external events (last 24 hours)
        const last24Hours = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        );

        // Retrieve community posts and external events simultaneously
        const [communityPosts, externalEvents] = await Promise.all([
            Post.find({
                location: {
                    $geoWithin: {
                        $geometry: visibleArea
                    }
                },
                hidden: false,
                expiresAt: { $gt: new Date() }
            })
                .populate("author", "username")
                .limit(50)
                .lean(),

            ExternalEvent.find({
                location: {
                    $geoWithin: {
                        $geometry: visibleArea
                    }
                },
                occurredAt: { $gte: last24Hours }
            })
                .select(
                    "source externalId category title description location occurredAt sourceUrl"
                )
                .limit(50)
                .lean()
        ]);

        return res.status(200).json({
            success: true,
            data: {
                communityPosts,
                externalEvents,
                counts: {
                    communityPosts: communityPosts.length,
                    externalEvents: externalEvents.length
                }
            }
        });

    } catch (error) {
        console.error("Map controller error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve map data."
        });
    }
};
