import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Pie, Bar } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";
import "./Statistics.css";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

function Statistics() {
    const [stats, setStats] = useState({
        totalDevices: 0,
        activeDevices: 0,
        trustedDevices: 0,
        suspiciousAlerts: 0,
        vendorStats: [],
    });
    const [loading, setLoading] = useState(true);
    const [exportLoading, setExportLoading] = useState(false);
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/devices/stats/summary",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setStats(response.data);
        } catch (err) {
            toast.error("Failed to fetch statistics");
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async (format) => {
        setExportLoading(true);
        try {
            const response = await axios.get(
                `http://localhost:5000/api/export/${format}/devices`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                    responseType: format === "pdf" ? "blob" : "json",
                }
            );

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `devices_report.${format}`);
            document.body.appendChild(link);
            link.click();
            toast.success(`Report exported as ${format.toUpperCase()}`);
        } catch (err) {
            toast.error(`Failed to export ${format.toUpperCase()}`);
        } finally {
            setExportLoading(false);
        }
    };

    if (loading) return <div className="loading">Loading statistics...</div>;

    const pieData = {
        labels: ["Active", "Inactive"],
        datasets: [
            {
                data: [stats.activeDevices, stats.totalDevices - stats.activeDevices],
                backgroundColor: ["#4caf50", "#f44336"],
                borderColor: ["#45a049", "#da190b"],
                borderWidth: 2,
            },
        ],
    };

    const vendorLabels = stats.vendorStats.map((v) => v._id || "Unknown");
    const vendorCounts = stats.vendorStats.map((v) => v.count);

    const barData = {
        labels: vendorLabels,
        datasets: [
            {
                label: "Device Count",
                data: vendorCounts,
                backgroundColor: "#2196f3",
                borderColor: "#1976d2",
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="statistics">
            <h2>Network Statistics</h2>

            <div className="stats-summary">
                <div className="stat-box">
                    <h3>Total Devices</h3>
                    <p className="value">{stats.totalDevices}</p>
                </div>
                <div className="stat-box">
                    <h3>Active Devices</h3>
                    <p className="value active">{stats.activeDevices}</p>
                </div>
                <div className="stat-box">
                    <h3>Trusted Devices</h3>
                    <p className="value trusted">{stats.trustedDevices}</p>
                </div>
                <div className="stat-box">
                    <h3>Unresolved Alerts</h3>
                    <p className="value alert">{stats.suspiciousAlerts}</p>
                </div>
            </div>

            <div className="charts-container">
                <div className="chart-box">
                    <h3>Device Status</h3>
                    <Pie data={pieData} options={{ responsive: true, plugins: { legend: { position: "bottom" } } }} />
                </div>

                <div className="chart-box">
                    <h3>Top Vendors</h3>
                    <Bar data={barData} options={{ responsive: true, indexAxis: "y" }} />
                </div>
            </div>

            <div className="export-section">
                <h3>Export Reports</h3>
                <div className="export-buttons">
                    <button
                        onClick={() => handleExport("pdf")}
                        disabled={exportLoading}
                        className="export-btn pdf"
                    >
                        📄 Export as PDF
                    </button>
                    <button
                        onClick={() => handleExport("csv")}
                        disabled={exportLoading}
                        className="export-btn csv"
                    >
                        📊 Export as CSV
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Statistics;
