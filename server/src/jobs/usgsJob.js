import cron from "node-cron";
import { runUSGSIngestion } from "../services/usgsIngestion.js";

export function startUSGSJob() {

    let isRunning = false;

    cron.schedule("*/5 * * * *", async () => {

        if (isRunning) {
            console.log("Previous USGS ingestion is still running.");
            return;
        }

        isRunning = true;

        try {
            console.log("Starting USGS ingestion...");

            const result = await runUSGSIngestion();

            console.log("USGS ingestion completed:", result);

        } catch (error) {
            console.error("USGS ingestion failed:", error);

        } finally {
            isRunning = false;
        }

    });

    console.log("USGS ingestion job scheduled.");
}