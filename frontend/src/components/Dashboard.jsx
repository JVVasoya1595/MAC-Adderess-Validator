import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import "./Dashboard.css";

function Dashboard() {
    const [stats, setStats] = useState({
        totalDevices: 0,
        activeDevices: 0,
        alerts: 0,
    });
    const [devices, setDevices] = useState([]);
    const [scanning, setScanning] = useState(false);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchStats();
        fetchDevices();
        
        // Refresh every 10 seconds
        const interval = setInterval(() => {
            fetchStats();
            fetchDevices();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const fetchStats = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/devices/stats/summary",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setStats(response.data);
        } catch (err) {
            console.error("Error fetching stats:", err.message);
        }
    };

    const fetchDevices = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/devices",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setDevices(response.data.slice(0, 10));
        } catch (err) {
            console.error("Error fetching devices:", err.message);
        }
    };

    const handleScan = async () => {
        setScanning(true);
        try {
            const response = await axios.post(
                "http://localhost:5000/api/devices/scan",
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success(`Found ${response.data.devicesFound} device(s)`);
            fetchStats();
            fetchDevices();
        } catch (err) {
            toast.error("Scan failed: " + (err.response?.data?.message || err.message));
        } finally {
            setScanning(false);
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Network Dashboard</h2>
                <button
                    onClick={handleScan}
                    disabled={scanning}
                    className="scan-btn"
                >
                    {scanning ? "⏳ Scanning..." : "🔍 Scan Network"}
                </button>
            </div>

            <div className="stats-container">
                <div className="stat-card">
                    <h3>Total Devices</h3>
                    <p className="stat-value">{stats.totalDevices}</p>
                </div>
                <div className="stat-card">
                    <h3>Active Devices</h3>
                    <p className="stat-value">{stats.activeDevices}</p>
                </div>
                <div className="stat-card alert-card">
                    <h3>Alerts</h3>
                    <p className="stat-value">{stats.alerts}</p>
                </div>
            </div>

            <div className="devices-preview">
                <h3>Recent Devices</h3>
                {devices.length === 0 ? (
                    <p className="no-data">No devices found. Click "Scan Network" to discover devices.</p>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>MAC Address</th>
                                <th>IP Address</th>
                                <th>Vendor</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {devices.map((device) => (
                                <tr key={device.macAddress}>
                                    <td className="mac-address">{device.macAddress}</td>
                                    <td>{device.ipAddress}</td>
                                    <td>{device.vendor || "Unknown"}</td>
                                    <td>
                                        <span className={`status ${(device.status || "").toLowerCase()}`}>
                                            {device.status || "Unknown"}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
