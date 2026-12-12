
import mongoose from "mongoose";

const confirmSchema = new mongoose.Schema({
    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

confirmSchema.index(
    { post: 1, user: 1 },
    { unique: true }
);

const Confirmation = mongoose.model("Confirmation", confirmSchema);

export default Confirmation;
