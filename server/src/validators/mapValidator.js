import { z } from "zod";

export const mapValidator = (req, res, next) => {
    const schema = z.object({
        west: z.coerce.number().min(-180).max(180),
        south: z.coerce.number().min(-90).max(90),
        east: z.coerce.number().min(-180).max(180),
        north: z.coerce.number().min(-90).max(90)
    }).strict();

    const result = schema.safeParse(req.query);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid map boundaries.",
            errors: result.error.flatten()
        });
    }

    const { west, south, east, north } = result.data;

    if (south >= north || west === east) {
        return res.status(400).json({
            success: false,
            message: "Invalid geographical boundaries."
        });
    }

    req.mapBounds = { west, south, east, north };

    next();
};
