
import Post from "../models/post.js";
import ExternalEvent from "../models/externalEvent.js";

// Build a GeoJSON rectangle
const createRectangle = (west, south, east, north) => ({
    type: "Polygon",
    coordinates: [[
        [west, south],
        [east, south],
        [east, north],
        [west, north],
        [west, south]
    ]]
});

export const getNearbyMapData = async (req, res) => {
    try {
        const { west, south, east, north } = req.mapBounds;

        let locationFilter;

        if (west <= east) {
            // Normal viewport: one rectangle
            const visibleArea = createRectangle(
                west,
                south,
                east,
                north
            );

            locationFilter = {
                location: {
                    $geoWithin: {
                        $geometry: visibleArea
                    }
                }
            };
        } else {
            // Date Line crossing: split into two rectangles
            const westernArea = createRectangle(
                west,
                south,
                180,
                north
            );

            const easternArea = createRectangle(
                -180,
                south,
                east,
                north
            );

            locationFilter = {
                $or: [
                    {
                        location: {
                            $geoWithin: {
                                $geometry: westernArea
                            }
                        }
                    },
                    {
                        location: {
                            $geoWithin: {
                                $geometry: easternArea
                            }
                        }
                    }
                ]
            };
        }

        const last24Hours = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        );

        const [communityPosts, externalEvents] = await Promise.all([
            Post.find({
                ...locationFilter,
                hidden: false,
                expiresAt: { $gt: new Date() }
            })
                .populate("author", "username")
                .limit(50)
                .lean(),

            ExternalEvent.find({
                ...locationFilter,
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
