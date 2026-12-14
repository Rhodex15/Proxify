
const USGS_FEED_URL =
    "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";

export async function fetchUSGSEarthquakes() {
    try {
        // 1. Request earthquake information
        const response = await fetch(USGS_FEED_URL);

        // 2. Check whether the request succeeded
        if (!response.ok) {
            throw new Error(
                `USGS request failed: ${response.status}`
            );
        }

        // 3. Convert the response into JavaScript data
        const data = await response.json();

        // 4. Validate the general response structure
        if (
            data.type !== "FeatureCollection" ||
            !Array.isArray(data.features)
        ) {
            throw new Error("Invalid USGS GeoJSON response");
        }

        // 5. Transform each earthquake into Proxify's format
        const earthquakes = data.features
            .map(feature => {
                const properties = feature.properties;
                const coordinates = feature.geometry?.coordinates;

                // Reject incomplete or invalid records
                if (
                    !feature.id ||
                    !properties ||
                    !Array.isArray(coordinates) ||
                    coordinates.length < 2 ||
                    !coordinates.slice(0, 2).every(Number.isFinite) ||
                    !Number.isFinite(properties.time) ||
                    typeof properties.url !== "string" ||
                    !properties.url.startsWith("https://")
                ) {
                    return null;
                }

                const [longitude, latitude, depth] = coordinates;

                if (
                    longitude < -180 || longitude > 180 ||
                    latitude < -90 || latitude > 90
                ) {
                    return null;
                }

                const occurredAt = new Date(properties.time);

                if (Number.isNaN(occurredAt.getTime())) {
                    return null;
                }

                return {
                    source: "usgs",

                    externalId: feature.id,

                    category: "earthquake",

                    title:
                        properties.title ||
                        `Earthquake near ${properties.place || "unknown location"}`,

                    description: properties.place || null,

                    location: {
                        type: "Point",
                        coordinates: [longitude, latitude]
                    },

                    occurredAt,

                    sourceUrl: properties.url,

                    fetchedAt: new Date(),

                    metadata: {
                        magnitude: properties.mag ?? null,
                        depthKm: Number.isFinite(depth) ? depth : null,
                        tsunami: properties.tsunami ?? null,
                        alert: properties.alert ?? null,
                        status: properties.status ?? null,
                        updatedAt: properties.updated
                            ? new Date(properties.updated)
                            : null
                    }
                };
            })
            .filter(Boolean);

        return earthquakes;

    } catch (error) {
        throw new Error(
            `Failed to fetch USGS earthquakes: ${error.message}`,
            { cause: error }
        );
    }
}
