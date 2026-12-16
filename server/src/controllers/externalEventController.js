import ExternalEvent from "../models/externalEvent.js";

export async function getNearbyExternalEvents(req, res, next) {
    try {
        const {
            longitude,
            latitude,
            radius,
            category
        } = req.validatedExternalEventQuery;

        // Convert kilometres to metres
        const maxDistance = radius * 1000;

        // Only retrieve events from the last 24 hours
        const twentyFourHoursAgo = new Date(
            Date.now() - 24 * 60 * 60 * 1000
        );

        // Build the geospatial query
        const query = {
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [longitude, latitude]
                    },
                    $maxDistance: maxDistance
                }
            },
            occurredAt: {
                $gte: twentyFourHoursAgo
            }
        };

        // Apply optional category filter
        if (category) {
            query.category = category;
        }

        const events = await ExternalEvent.find(query)
            .select(
                "source externalId category title description location occurredAt sourceUrl fetchedAt metadata"
            )
            .limit(50)
            .lean();

        return res.status(200).json({
            message: "Nearby external events retrieved successfully",
            count: events.length,
            search: {
                longitude,
                latitude,
                radius,
                category: category || "all"
            },
            data: events
        });

    } catch (error) {
        next(error);
    }
}
