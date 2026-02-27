const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ["Suspicious Device", "Unknown Vendor", "Multiple Connections", "Intrusion Attempt", "Policy Violation"],
        required: true,
    },
    severity: {
        type: String,
        enum: ["Low", "Medium", "High", "Critical"],
        default: "Medium",
    },
    macAddress: {
        type: String,
        required: true,
    },
    ipAddress: {
        type: String,
    },
    vendor: {
        type: String,
        default: "Unknown",
    },
    description: {
        type: String,
        required: true,
    },
    isResolved: {
        type: Boolean,
        default: false,
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true,
    },
    resolvedAt: {
        type: Date,
        default: null,
    },
    action: {
        type: String,
        enum: ["None", "Block", "Quarantine", "Investigate"],
        default: "None",
    },
});

module.exports = mongoose.model("Alert", alertSchema);
