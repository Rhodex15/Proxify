import { z } from "zod";

const moderationSchema = z.object({
    decision: z.enum(["approve", "hide"]),
    reason: z.string()
        .trim()
        .min(5)
        .max(300)
}).strict();

export function validateModeration(req, res, next) {
    const result = moderationSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Invalid moderation data",
            errors: result.error.issues
        });
    }

    req.validatedModeration = result.data;
    next();
}