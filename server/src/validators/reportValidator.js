
import { z } from "zod";

const reportSchema = z.object({
    reason: z.enum([
        "misinformation",
        "spam",
        "inappropriate",
        "wrong_location",
        "other"
    ])
}).strict();

export function validateReport(req, res, next) {
    const result = reportSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Invalid report data",
            errors: result.error.flatten()
        });
    }

    req.validatedReport = result.data;
    next();
}
