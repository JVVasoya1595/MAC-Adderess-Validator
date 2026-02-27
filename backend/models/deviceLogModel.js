const mongoose = require("mongoose");

const deviceLogSchema = new mongoose.Schema({
    macAddress: {
        type: String,
        required: true,
    },
    ipAddress: {
        type: String,
        required: true,
    },
    vendor: {
        type: String,
        default: "Unknown",
    },
    event: {
        type: String,
        enum: ["Connected", "Disconnected", "Status Changed"],
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true,
    },
    duration: {
        type: Number, // Connection duration in seconds
        default: null,
    },
    details: {
        type: Object,
        default: {},
    },
});

module.exports = mongoose.model("DeviceLog", deviceLogSchema);
