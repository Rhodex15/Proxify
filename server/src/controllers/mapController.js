import Post from "../models/post.js";
import ExternalEvent from "../models/externalEvent.js";

const createRectangle = (west, south, east, north) => ({
    type: "Polygon",
    coordinates: [[
        [west, south], [east, south], [east, north],
        [west, north], [west, south],
    ]],
});

export async function getNearbyMapData(req, res, next) {
    try {
        const { west, south, east, north, zoom } = req.mapBounds;
        let locationFilter;

        if (west === -180 && east === 180) {
            const sections = [
                createRectangle(-180, south, -90, north),
                createRectangle(-90, south, 0, north),
                createRectangle(0, south, 90, north),
                createRectangle(90, south, 180, north),
            ];
            locationFilter = {
                $or: sections.map((area) => ({
                    location: { $geoWithin: { $geometry: area } },
                })),
            };
        } else if (west <= east) {
            locationFilter = {
                location: {
                    $geoWithin: {
                        $geometry: createRectangle(west, south, east, north),
                    },
                },
            };
        } else {
            const westernArea = createRectangle(west, south, 180, north);
            const easternArea = createRectangle(-180, south, east, north);
            locationFilter = {
                $or: [westernArea, easternArea].map((area) => ({
                    location: { $geoWithin: { $geometry: area } },
                })),
            };
        }

        // Broad views receive fewer individual records; close views receive detail.
        const resultLimit = zoom < 4 ? 12 : zoom < 7 ? 25 : zoom < 11 ? 50 : 100;
        const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const now = new Date();

        const [communityPosts, externalEvents] = await Promise.all([
            Post.find({
                ...locationFilter,
                hidden: false,
                expiresAt: { $gt: now },
            })
                .populate("author", "username")
                .sort({ createdAt: -1 })
                .limit(resultLimit)
                .lean(),
            ExternalEvent.find({
                ...locationFilter,
                occurredAt: { $gte: last24Hours },
            })
                .select("source externalId category title description location occurredAt sourceUrl fetchedAt metadata")
                .sort({ occurredAt: -1 })
                .limit(resultLimit)
                .lean(),
        ]);

        return res.status(200).json({
            success: true,
            data: {
                communityPosts,
                externalEvents,
                counts: {
                    communityPosts: communityPosts.length,
                    externalEvents: externalEvents.length,
                },
                zoom,
                limit: resultLimit,
            },
        });
    } catch (error) {
        return next(error);
    }
}
