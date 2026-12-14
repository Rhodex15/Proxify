import jwt from "jsonwebtoken";
import User from "../models/users.js";

export async function protect(req, res, next) {
    try {
        const authHeader = req.get("Authorization");

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Not authorized"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Retrieve the authenticated user
        const user = await User.findById(decoded.userId)
            .select("_id role");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        // Attach user information to the request
        req.user = {
            id: user._id,
            role: user.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}
