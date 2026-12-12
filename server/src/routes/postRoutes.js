import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { validatePost } from "../validators/postValidator.js";
import { createPost } from "../controllers/postController.js";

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
    authMiddleware,
    validateUpdatePost,
    updatePost
);
router.delete(
    "/:id",
    authMiddleware,
    deletePost
);

export default router;