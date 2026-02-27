const mongoose = require("mongoose");

const macSchema = new mongoose.Schema({
    address: {
        type: String,
        required: true,
    },
    type: {
        type: String, // Unicast, Multicast, Broadcast
        required: true,
    },
    isValid: {
        type: Boolean,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("MAC", macSchema);
