
import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    reason: {
        type: String,
        enum: [
            "misinformation",
            "spam",
            "inappropriate",
            "wrong_location",
            "other"
        ],
        required: true
    }

}, { timestamps: true });

reportSchema.index(
    { post: 1, user: 1 },
    { unique: true }
);

const Report = mongoose.model("Report", reportSchema);

export default Report;
