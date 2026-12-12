import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { validatePost } from "../validators/postValidator.js";
import { createPost } from "../controllers/postController.js";
import { validateNearbyPosts } from "../validators/nearbyPostsValidator.js";
import { getNearbyPosts } from "../controllers/postController.js";
import { validateUpdatePost } from "../validators/updatePostValidator.js";
import { updatePost } from "../controllers/postController.js";
import { deletePost } from "../controllers/postController.js";
import { confirmPost, removeConfirmation } from "../controllers/confirmationController.js";
import { validateReport } from "../validators/reportValidator.js";
import { reportPost } from "../controllers/reportController.js";
import { removeReport } from "../controllers/reportController.js";

const router = express.Router()

router.post(
    "/",
    protect,
    validatePost,
    createPost
);
router.get(
    "/nearby",
    validateNearbyPosts,
    getNearbyPosts
);
router.patch(
    "/:id",
    protect,
    validateUpdatePost,
    updatePost
);
router.delete(
    "/:id",
    protect,
    deletePost
);
router.post(
    "/:id/confirm",
    protect,
    confirmPost
);
router.delete(
    "/:id/confirm",
    protect,
    removeConfirmation
);
router.post(
    "/:id/report",
    protect,
    validateReport,
    reportPost
);
router.delete(
    "/:id/report",
    protect,
    removeReport
);

export default router;