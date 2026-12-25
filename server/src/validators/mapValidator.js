import { z } from "zod";

const mapQuerySchema = z.object({
    west: z.coerce.number().finite().min(-180).max(180),
    south: z.coerce.number().finite().min(-90).max(90),
    east: z.coerce.number().finite().min(-180).max(180),
    north: z.coerce.number().finite().min(-90).max(90),
    zoom: z.coerce.number().finite().min(0).max(22).default(2),
}).strict();

export function mapValidator(req, res, next) {
    const result = mapQuerySchema.safeParse(req.query);
    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Invalid map query parameters.",
            errors: result.error.flatten(),
        });
    }

    const { west, south, east, north, zoom } = result.data;
    if (south >= north || west === east) {
        return res.status(400).json({
            success: false,
            message: "Invalid geographical boundaries.",
        });
    }

    req.mapBounds = { west, south, east, north, zoom };
    next();
}
