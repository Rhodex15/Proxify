import { z } from "zod";

const updatePostSchema = z.object({
    category: z.enum([
        "Traffic",
        "Flooding",
        "Power",
        "Events",
        "Deals",
        "Other"
    ]),

    text: z.string().trim().min(1).max(280),

    imageUrl: z.string().url().nullable(),

    location: z.object({
        type: z.literal("Point"),
        coordinates: z.tuple([
            z.number().finite().min(-180).max(180),
            z.number().finite().min(-90).max(90)
        ])
    }).strict()

}).partial()
  .strict()
  .refine(data => Object.keys(data).length > 0, {
      message: "At least one field must be provided"
  });

export function validateUpdatePost(req, res, next) {
    const result = updatePostSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Invalid post data",
            errors: result.error.flatten()
        });
    }

    req.validatedPost = result.data;
    next();
}