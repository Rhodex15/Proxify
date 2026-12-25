import cron from "node-cron";
import { runUSGSIngestion } from "../services/usgsIngestion.js";

export function startUSGSJob() {
    let isRunning = false;
    const run = async () => {
        if (isRunning) return;
        isRunning = true;
        try {
            const result = await runUSGSIngestion();
            console.log("USGS ingestion completed:", result);
        } catch (error) {
            console.error("USGS ingestion failed:", error.message);
        } finally {
            isRunning = false;
        }
    };
    void run();
    cron.schedule("*/5 * * * *", run);
    console.log("USGS ingestion job scheduled.");
}
