import express from "express";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

import {
    getPendingReports
} from "../controllers/adminController.js";

const router = express.Router();

router.get(
    "/reports",
    protect,
    adminOnly,
    getPendingReports
);

export default router;
