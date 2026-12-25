import mongoose from "mongoose";

const externalEventSchema = new mongoose.Schema({
    source: {
        type: String,
        enum: ["usgs", "gdacs", "nasa_eonet", "gdelt"],
        required: true
    },

    externalId: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: [
            "earthquake",
            "wildfire",
            "storm",
            "flood",
            "other"
        ],
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: null
    },

    location: {
        type: {
            type: String,
            enum: ["Point"],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },

    occurredAt: {
        type: Date,
        required: true
    },

    sourceUrl: {
        type: String,
        required: true
    },

    fetchedAt: {
        type: Date,
        default: Date.now
    },

    metadata: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }

}, { timestamps: true });

// Prevent duplicate events from the same provider
externalEventSchema.index(
    { source: 1, externalId: 1 },
    { unique: true }
);

// Enable geographical queries
externalEventSchema.index({ location: "2dsphere" });

// Support chronological event queries
externalEventSchema.index({ occurredAt: -1 });

const ExternalEvent = mongoose.models.ExternalEvent || mongoose.model("ExternalEvent", externalEventSchema);

export default ExternalEvent;
