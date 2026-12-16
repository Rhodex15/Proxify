import { z } from "zod";

const externalEventQuerySchema = z.object({
    longitude: z.coerce.number()
        .min(-180)
        .max(180),

    latitude: z.coerce.number()
        .min(-90)
        .max(90),

    radius: z.coerce.number()
        .positive()
        .max(5000)
        .default(50),

    category: z.enum([
        "earthquake",
        "wildfire",
        "storm",
        "flood",
        "other"
    ]).optional()
}).strict();

export function validateExternalEventQuery(req, res, next) {
    const result = externalEventQuerySchema.safeParse(req.query);

    if (!result.success) {
        return res.status(400).json({
            message: "Invalid external event query parameters",
            errors: result.error.issues
        });
    }

    req.validatedExternalEventQuery = result.data;
    next();
}
