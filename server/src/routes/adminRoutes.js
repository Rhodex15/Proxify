import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { getPendingReports, getReportDetails } from "../controllers/adminController.js";

import { getPendingReports } from "../controllers/adminController.js";

const router = express.Router();

router.get(
    "/reports",
    protect,
    adminOnly,
    getPendingReports
);
router.get("/reports/:id", protect, adminOnly, getReportDetails);

export default router;
