import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { getPendingReports, getReportDetails, moderatePost } from "../controllers/adminController.js";

import { validateModeration } from "../validators/moderationValidator.js";


const router = express.Router();

router.get(
    "/reports",
    protect,
    adminOnly,
    getPendingReports
);

router.get("/reports/:id", protect, adminOnly, getReportDetails);

router.patch(
    "/posts/:id/moderate",
    protect,
    adminOnly,
    validateModeration,
    moderatePost
);

export default router;
