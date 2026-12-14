import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    category: {
        type: String,
        enum: [
            "Traffic",
            "Flooding",
            "Power",
            "Events",
            "Deals",
            "Other"
        ],
        required: true
    },

    text: {
        type: String,
        required: true,
        trim: true,
        maxlength: 280
    },

    imageUrl: {
        type: String,
        default: null
    },

    location: {
        type: {
            type: String,
            enum: ["Point"],
            default: "Point",
            required: true
        },
        coordinates: {
            type: [Number],
            required: true,
            validate: {
                validator: function (coords) {
                    if (!Array.isArray(coords) || coords.length !== 2) return false;
                    const [lng, lat] = coords;
                    const isValidLng = typeof lng === 'number' && Number.isFinite(lng) && lng >= -180 && lng <= 180;
                    const isValidLat = typeof lat === 'number' && Number.isFinite(lat) && lat >= -90 && lat <= 90;
                    return isValidLng && isValidLat;
                },
                message: props => `${props.value} is not a valid [longitude, latitude] coordinate pair.`
            }
        }
    },
    confirmCount: {
        type: Number,
        default: 0,
        min: 0,
    },

    reportCount: {
        type: Number,
        default: 0,
        min: 0,
    },

    hidden: {
        type: Boolean,
        default: false
    },

    expiresAt: {
        type: Date,
        required: true
    },

    moderationStatus: {
        type: String,
        enum: ["not_flagged", "pending_review", "reviewed"],
        default: "not_flagged"
    },

    moderationReason: {
        type: String,
        trim: true,
        default: null
    },

    moderatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    moderatedAt: {
        type: Date,
        default: null
    }


}, { timestamps: true });

postSchema.index({ location: "2dsphere" });
postSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

const Post =  mongoose.models.Post || mongoose.model("Post", postSchema);

export default Post;
