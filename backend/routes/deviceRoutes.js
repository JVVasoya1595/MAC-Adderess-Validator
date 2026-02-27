const express = require("express");
const Device = require("../models/deviceModel");
const DeviceLog = require("../models/deviceLogModel");
const Alert = require("../models/alertModel");
const TrustedDevice = require("../models/trustedDeviceModel");
const NetworkScanner = require("../utils/networkScanner");
const { authenticateToken, authorizeRole } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all devices
router.get("/", authenticateToken, async (req, res) => {
    try {
        const devices = await Device.find();
        res.json(devices);
    } catch (err) {
        res.status(500).json({ message: "Error fetching devices", error: err.message });
    }
});

// Scan network
router.post("/scan", authenticateToken, authorizeRole("Admin", "Network Manager"), async (req, res) => {
    try {
        const devices = await NetworkScanner.scanNetwork();

        // Process scanned devices
        for (const scannedDevice of devices) {
            let device = await Device.findOne({ macAddress: scannedDevice.macAddress });

            if (!device) {
                // New device detected
                device = new Device({
                    macAddress: scannedDevice.macAddress,
                    ipAddress: scannedDevice.ipAddress,
                    vendor: scannedDevice.vendor,
                    status: "Active",
                    firstSeen: new Date(),
                });

                // Check if it's trusted
                const trustedDevice = await TrustedDevice.findOne({
                    macAddress: scannedDevice.macAddress,
                });
                device.isTrusted = !!trustedDevice;

                // Create alert for new unknown device
                if (!device.isTrusted) {
                    const alert = new Alert({
                        type: "Suspicious Device",
                        severity: "Medium",
                        macAddress: device.macAddress,
                        ipAddress: device.ipAddress,
                        vendor: device.vendor,
                        description: `New unknown device detected: ${device.vendor || "Unknown"}`,
                    });
                    await alert.save();
                }
            } else {
                // Update existing device
                device.ipAddress = scannedDevice.ipAddress;
                device.status = "Active";
                device.lastSeen = new Date();
                device.connectionCount += 1;
            }

            await device.save();

            // Log the event
            const log = new DeviceLog({
                macAddress: device.macAddress,
                ipAddress: device.ipAddress,
                vendor: device.vendor,
                event: "Connected",
                timestamp: new Date(),
            });
            await log.save();
        }

        res.json({
            message: "Scan completed",
            devicesFound: devices.length,
            devices,
        });
    } catch (err) {
        res.status(500).json({ message: "Scan error", error: err.message });
    }
});

// Get device statistics
router.get("/stats/summary", authenticateToken, async (req, res) => {
    try {
        const totalDevices = await Device.countDocuments();
        const activeDevices = await Device.countDocuments({ status: "Active" });
        const trustedDevices = await Device.countDocuments({ isTrusted: true });
        const suspiciousAlerts = await Alert.countDocuments({ isResolved: false });

        // Vendor statistics
        const vendorStats = await Device.aggregate([
            {
                $group: {
                    _id: "$vendor",
                    count: { $sum: 1 },
                },
            },
            { $sort: { count: -1 } },
            { $limit: 10 },
        ]);

        res.json({
            totalDevices,
            activeDevices,
            trustedDevices,
            suspiciousAlerts,
            vendorStats,
        });
    } catch (err) {
        res.status(500).json({ message: "Error fetching stats", error: err.message });
    }
});

// Get device history
router.get("/history/activities", authenticateToken, async (req, res) => {
    try {
        const { limit = 100, skip = 0 } = req.query;
        const logs = await DeviceLog.find()
            .sort({ timestamp: -1 })
            .limit(parseInt(limit))
            .skip(parseInt(skip));

        const total = await DeviceLog.countDocuments();

        res.json({
            total,
            logs,
        });
    } catch (err) {
        res.status(500).json({ message: "Error fetching history", error: err.message });
    }
});

// Add device to trusted list
router.post("/trusted/add", authenticateToken, authorizeRole("Admin", "Network Manager"), async (req, res) => {
    try {
        const { macAddress, ipAddress, deviceName, owner, notes } = req.body;

        const trustedDevice = new TrustedDevice({
            macAddress: macAddress.toUpperCase(),
            ipAddress,
            deviceName,
            owner,
            addedBy: req.user.userId,
            notes,
        });

        await trustedDevice.save();

        // Update device as trusted
        await Device.updateOne(
            { macAddress: macAddress.toUpperCase() },
            { isTrusted: true }
        );

        res.status(201).json({
            message: "Device added to trusted list",
            trustedDevice,
        });
    } catch (err) {
        res.status(500).json({ message: "Error adding trusted device", error: err.message });
    }
});

// Get alerts
router.get("/alerts/list", authenticateToken, async (req, res) => {
    try {
        const { status = "unresolved" } = req.query;
        const query = status === "unresolved" ? { isResolved: false } : {};

        const alerts = await Alert.find(query).sort({ timestamp: -1 }).limit(100);

        res.json(alerts);
    } catch (err) {
        res.status(500).json({ message: "Error fetching alerts", error: err.message });
    }
});

// Resolve alert
router.post("/alerts/:id/resolve", authenticateToken, authorizeRole("Admin"), async (req, res) => {
    try {
        const alert = await Alert.findByIdAndUpdate(
            req.params.id,
            {
                isResolved: true,
                resolvedAt: new Date(),
                action: req.body.action || "None",
            },
            { new: true }
        );

        res.json({
            message: "Alert resolved",
            alert,
        });
    } catch (err) {
        res.status(500).json({ message: "Error resolving alert", error: err.message });
    }
});

// Keep parameterized route last so it does not shadow static GET paths.
router.get("/:mac", authenticateToken, async (req, res) => {
    try {
        const device = await Device.findOne({ macAddress: req.params.mac.toUpperCase() });
        if (!device) {
            return res.status(404).json({ message: "Device not found" });
        }

        // Get device history
        const logs = await DeviceLog.find({ macAddress: device.macAddress }).sort({ timestamp: -1 }).limit(50);

        res.json({
            device,
            history: logs,
        });
    } catch (err) {
        res.status(500).json({ message: "Error fetching device details", error: err.message });
    }
});

module.exports = router;
