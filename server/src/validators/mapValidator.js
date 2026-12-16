
import { z } from "zod";

const mapQuerySchema = z.object({
    longitude: z.coerce.number()
        .min(-180)
        .max(180),

    latitude: z.coerce.number()
        .min(-90)
        .max(90),

    radius: z.coerce.number()
        .positive()
        .max(5000)
        .default(50)
}).strict();

export function validateMapQuery(req, res, next) {
    const result = mapQuerySchema.safeParse(req.query);

    if (!result.success) {
        return res.status(400).json({
            message: "Invalid map query parameters",
            errors: result.error.issues
        });
    }

    req.validatedMapQuery = result.data;
    next();
}
