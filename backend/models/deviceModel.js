const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema({
    macAddress: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
    },
    ipAddress: {
        type: String,
        required: true,
    },
    vendor: {
        type: String,
        default: "Unknown",
    },
    deviceName: {
        type: String,
        default: "Unknown Device",
    },
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active",
    },
    deviceType: {
        type: String,
        enum: ["Computer", "Mobile", "Printer", "Router", "IoT", "Unknown"],
        default: "Unknown",
    },
    isTrusted: {
        type: Boolean,
        default: false,
    },
    firstSeen: {
        type: Date,
        default: Date.now,
    },
    lastSeen: {
        type: Date,
        default: Date.now,
    },
    connectionCount: {
        type: Number,
        default: 1,
    },
});

module.exports = mongoose.model("Device", deviceSchema);
