import Post from '../models/Post.js';

export async function createPost(req, res) {
    try {
        const { category, text, imageUrl, location } = req.validatedPost;

        const author = req.user.id

        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

        const post = await Post.create({
            author,
            category,
            text,
            imageUrl,
            location,
            expiresAt
        });

        console.log("Post created successfully")
        return res.status(201).json({
            message: "Post created successfully",
            post: post
        })
    }
    catch(error){
        console.error("Failed to create task:", error);
        res.status(500).json({
            message: error.message
        })
        next(error);
    };   
}
export async function getNearbyPosts(req, res){
    try{
        const { longitude, latitude, radius } = req.validatedNearbyQuery;
        const posts =  await Post.find({
            location: {
                $near: {
                    $geometry: {
                        type: "Point",
                        coordinates: [longitude, latitude]
                    },
                    $maxDistance: radius * 1000
                }
            },
            hidden: false,
            expiresAt: { $gt: new Date() }
        }).limit(50);
        return res.status(200).json({
            message: "Nearby posts retrieved successfully",
            count: posts.length,
            data: posts
        });
    }
    catch(error){
        next(error);
    }
}
