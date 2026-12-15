
import { fetchUSGSEarthquakes } from "./providers/usgsProvider.js";
import { ingestExternalEvents } from "./ingestionService.js";

export async function runUSGSIngestion() {
    try {
        // 1. Fetch and normalize earthquake data
        const earthquakes = await fetchUSGSEarthquakes();

        console.log(
            `USGS returned ${earthquakes.length} earthquakes`
        );

        // 2. Store the events in MongoDB
        const result = await ingestExternalEvents(earthquakes);

        console.log("USGS ingestion completed:", result);

        return result;

    } catch (error) {
        console.error("USGS ingestion failed:", error.message);
        throw error;
    }
}
