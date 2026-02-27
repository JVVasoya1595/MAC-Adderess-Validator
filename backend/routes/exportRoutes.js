const express = require("express");
const PDFDocument = require("pdfkit");
const { createObjectCsvStringifier } = require("csv-writer");
const Device = require("../models/deviceModel");
const DeviceLog = require("../models/deviceLogModel");
const Alert = require("../models/alertModel");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

// Export devices as PDF
router.get("/pdf/devices", authenticateToken, async (req, res) => {
    try {
        const devices = await Device.find();

        const doc = new PDFDocument();
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "attachment; filename=devices_report.pdf");

        doc.pipe(res);

        // Title
        doc.fontSize(20).text("Network Devices Report", { align: "center" });
        doc.fontSize(12).text(`Generated on: ${new Date().toLocaleString()}`, { align: "center" });
        doc.moveDown();

        // Summary
        doc.fontSize(14).text("Summary");
        doc.fontSize(11);
        doc.text(`Total Devices: ${devices.length}`);
        doc.text(`Active Devices: ${devices.filter((d) => d.status === "Active").length}`);
        doc.text(`Trusted Devices: ${devices.filter((d) => d.isTrusted).length}`);
        doc.moveDown();

        // Device details
        doc.fontSize(14).text("Device Details");
        doc.fontSize(10);

        devices.forEach((device, index) => {
            doc.text(`${index + 1}. MAC: ${device.macAddress}`);
            doc.text(`   IP: ${device.ipAddress}`);
            doc.text(`   Vendor: ${device.vendor}`);
            doc.text(`   Status: ${device.status}`);
            doc.text(`   Trusted: ${device.isTrusted ? "Yes" : "No"}`);
            doc.text(`   First Seen: ${device.firstSeen.toLocaleString()}`);
            doc.text(`   Last Seen: ${device.lastSeen.toLocaleString()}`);
            doc.moveDown(0.5);
        });

        doc.end();
    } catch (err) {
        res.status(500).json({ message: "Error generating PDF", error: err.message });
    }
});

// Export devices as CSV
router.get("/csv/devices", authenticateToken, async (req, res) => {
    try {
        const devices = await Device.find();

        const csvStringifier = createObjectCsvStringifier({
            header: [
                { id: "macAddress", title: "MAC Address" },
                { id: "ipAddress", title: "IP Address" },
                { id: "vendor", title: "Vendor" },
                { id: "deviceName", title: "Device Name" },
                { id: "status", title: "Status" },
                { id: "isTrusted", title: "Is Trusted" },
                { id: "firstSeen", title: "First Seen" },
                { id: "lastSeen", title: "Last Seen" },
                { id: "connectionCount", title: "Connection Count" },
            ],
        });

        const records = devices.map((device) => ({
            macAddress: device.macAddress,
            ipAddress: device.ipAddress,
            vendor: device.vendor,
            deviceName: device.deviceName,
            status: device.status,
            isTrusted: device.isTrusted ? "Yes" : "No",
            firstSeen: device.firstSeen.toLocaleString(),
            lastSeen: device.lastSeen.toLocaleString(),
            connectionCount: device.connectionCount,
        }));

        const csvData = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);

        res.setHeader("Content-Type", "text/csv");
        res.setHeader("Content-Disposition", "attachment; filename=devices_report.csv");
        res.send(csvData);
    } catch (err) {
        res.status(500).json({ message: "Error generating CSV", error: err.message });
    }
});

// Export alerts as CSV
router.get("/csv/alerts", authenticateToken, async (req, res) => {
    try {
        const alerts = await Alert.find().sort({ timestamp: -1 });

        const csvStringifier = createObjectCsvStringifier({
            header: [
                { id: "type", title: "Type" },
                { id: "severity", title: "Severity" },
                { id: "macAddress", title: "MAC Address" },
                { id: "ipAddress", title: "IP Address" },
                { id: "vendor", title: "Vendor" },
                { id: "description", title: "Description" },
                { id: "timestamp", title: "Timestamp" },
                { id: "isResolved", title: "Is Resolved" },
                { id: "action", title: "Action" },
            ],
        });

        const records = alerts.map((alert) => ({
            type: alert.type,
            severity: alert.severity,
            macAddress: alert.macAddress,
            ipAddress: alert.ipAddress || "N/A",
            vendor: alert.vendor,
            description: alert.description,
            timestamp: alert.timestamp.toLocaleString(),
            isResolved: alert.isResolved ? "Yes" : "No",
            action: alert.action,
        }));

        const csvData = csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(records);

        res.setHeader("Content-Type", "text/csv");
        res.setHeader("Content-Disposition", "attachment; filename=alerts_report.csv");
        res.send(csvData);
    } catch (err) {
        res.status(500).json({ message: "Error generating CSV", error: err.message });
    }
});

module.exports = router;
