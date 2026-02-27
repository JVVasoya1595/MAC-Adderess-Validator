const express = require("express");
const router = express.Router();
const MAC = require("../models/macModel");
const { validateMAC } = require("../validation/macValidator");

router.post("/validate", async (req, res) => {
    const { address } = req.body;
    let type = "Invalid";
    let isValid = false;

    if (validateMAC(address)) {
        isValid = true;
        
        // Basic MAC Type Detection
        const firstByte = parseInt(address.substring(0, 2), 16);
        if (address.toLowerCase() === 'ff:ff:ff:ff:ff:ff') {
            type = "Broadcast";
        } else if (firstByte & 1) {
            type = "Multicast";
        } else {
            type = "Unicast";
        }
    }

    const newMAC = new MAC({ address, type, isValid });
    await newMAC.save();

    res.json({ address, type, isValid });
});

router.get("/history", async (req, res) => {
    const history = await MAC.find().sort({ date: -1 });
    res.json(history);
});

module.exports = router;
