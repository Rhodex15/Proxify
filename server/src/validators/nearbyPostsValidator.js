import {z} from "zod";

const nearbyPostsSchema = z.object({
    longitude: z.coerce.number().finite().min(-180).max(180),
    latitude: z.coerce.number().finite().min(-90).max(90),
    radius: z.coerce.number().finite().positive().max(50).default(5)
}).strict();

export function validateNearbyPosts(req, res, next){
    const result = nearbyPostsSchema.safeParse(req.query);

    if(!result.success){
        return res.status(400).json({
            message: "Invalid location parameters",
            errors: result.error.flatten()
        });
    }
    req.validatedNearbyQuery = result.data;
    next(); 
}