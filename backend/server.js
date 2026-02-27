require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/authRoutes");
const deviceRoutes = require("./routes/deviceRoutes");
const macRoutes = require("./routes/macRoutes");
const exportRoutes = require("./routes/exportRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
console.log("Connecting to MongoDB...");
mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/network_analyzer")
    .then(() => {
        console.log("✓ MongoDB Connected successfully");
    })
    .catch((err) => {
        console.error("✗ MongoDB Connection Error:", err.message);
        // Don't exit, try to continue anyway
    });

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/mac", macRoutes);
app.use("/api/export", exportRoutes);

// Health check
app.get("/api/health", (req, res) => {
    res.json({ 
        status: "Server is running",
        timestamp: new Date(),
        mongodb: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
    console.error("Error:", err);
    res.status(500).json({ 
        message: "Internal server error", 
        error: process.env.NODE_ENV === "development" ? err.message : undefined 
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║   Network Analyzer Server Started      ║
║   Port: ${PORT}                           ║
║   Env: ${process.env.NODE_ENV || "development"}                 ║
╚════════════════════════════════════════╝
    `);
});
