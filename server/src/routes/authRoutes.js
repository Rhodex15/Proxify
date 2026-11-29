import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { registerUser, loginUser } from "../controllers/authcontroller.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, async (req, res) => {
  res.json({
    message: "Welcome! You are authenticated.",
    user: req.user,
  });
});

export default router