import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./src/config/dbConnection.js";
import authRoutes from "./src/routes/authRoutes.js";
import postRoutes from "./src/routes/postRoutes.js";
import externalEventRoutes from "./src/routes/externalEventRoutes.js";
import mapRoutes from "./src/routes/mapRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import { startUSGSJob } from "./src/jobs/usgsJob.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(",") || true }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => res.json({ name: "Proxify API", status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/external-events", externalEventRoutes);
app.use("/api/map", mapRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((error, _req, res, _next) => {
    console.error("API error:", error);
    const status = error.statusCode || (error.name === "CastError" ? 400 : 500);
    res.status(status).json({ message: status === 500 ? "An unexpected server error occurred." : error.message });
});

async function startServer() {
    try {
        await connectDB();
        startUSGSJob();
        const port = process.env.PORT || 3000;
        app.listen(port, () => console.log(`Proxify API listening on port ${port}`));
    } catch (error) {
        console.error("Error starting Proxify API:", error);
        process.exit(1);
    }
}

startServer();
