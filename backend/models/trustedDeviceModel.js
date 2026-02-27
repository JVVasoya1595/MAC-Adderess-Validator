const mongoose = require("mongoose");

const trustedDeviceSchema = new mongoose.Schema({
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
    },
    deviceName: {
        type: String,
        required: true,
    },
    owner: {
        type: String,
        required: true,
    },
    addedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    addedAt: {
        type: Date,
        default: Date.now,
    },
    notes: {
        type: String,
        default: "",
    },
});

module.exports = mongoose.model("TrustedDevice", trustedDeviceSchema);
