import ExternalEvent from "../models/externalEvent.js";

export async function ingestExternalEvents(events) {
    try {
        // 1. Make sure we received an array
        if (!Array.isArray(events)) {
            throw new Error("Events must be an array");
        }

        // 2. Nothing to process
        if (events.length === 0) {
            return {
                processed: 0,
                inserted: 0,
                modified: 0
            };
        }

        // 3. Prepare MongoDB operations
        const operations = events.map(event => ({
            updateOne: {
                filter: {
                    source: event.source,
                    externalId: event.externalId
                },

                update: {
                    $set: event
                },

                upsert: true
            }
        }));

        // 4. Execute all operations
        const result = await ExternalEvent.bulkWrite(
            operations,
            { ordered: false }
        );

        // 5. Return ingestion statistics
        return {
            processed: events.length,
            inserted: result.upsertedCount,
            modified: result.modifiedCount
        };

    } catch (error) {
        throw new Error(
            `External event ingestion failed: ${error.message}`,
            { cause: error }
        );
    }
}
