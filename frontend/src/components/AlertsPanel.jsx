import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import "./AlertsPanel.css";

function AlertsPanel() {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("unresolved");
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchAlerts();
    }, [filter]);

    const fetchAlerts = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/devices/alerts/list?status=${filter}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setAlerts(response.data);
        } catch (err) {
            toast.error("Failed to fetch alerts");
        } finally {
            setLoading(false);
        }
    };

    const handleResolveAlert = async (alertId, action) => {
        try {
            await axios.post(
                `http://localhost:5000/api/devices/alerts/${alertId}/resolve`,
                { action },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Alert resolved");
            fetchAlerts();
        } catch (err) {
            toast.error("Failed to resolve alert");
        }
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case "Critical":
                return "#ff4444";
            case "High":
                return "#ff9800";
            case "Medium":
                return "#ffb74d";
            case "Low":
                return "#4caf50";
            default:
                return "#999";
        }
    };

    if (loading) return <div className="loading">Loading alerts...</div>;

    return (
        <div className="alerts-panel">
            <div className="alerts-header">
                <h2>Security Alerts</h2>
                <div className="filter-buttons">
                    <button
                        className={filter === "unresolved" ? "active" : ""}
                        onClick={() => setFilter("unresolved")}
                    >
                        Unresolved ({alerts.filter(a => !a.isResolved).length})
                    </button>
                    <button
                        className={filter === "all" ? "active" : ""}
                        onClick={() => setFilter("all")}
                    >
                        All ({alerts.length})
                    </button>
                </div>
            </div>

            {alerts.length === 0 ? (
                <div className="no-alerts">No alerts found</div>
            ) : (
                <div className="alerts-list">
                    {alerts.map((alert) => (
                        <div
                            key={alert._id}
                            className={`alert-item severity-${alert.severity.toLowerCase()}`}
                            style={{ borderLeft: `4px solid ${getSeverityColor(alert.severity)}` }}
                        >
                            <div className="alert-header">
                                <div>
                                    <h3>{alert.type}</h3>
                                    <p className="description">{alert.description}</p>
                                </div>
                                <span className={`severity ${alert.severity.toLowerCase()}`}>
                                    {alert.severity}
                                </span>
                            </div>

                            <div className="alert-details">
                                <div className="detail-item">
                                    <label>MAC Address:</label>
                                    <span>{alert.macAddress}</span>
                                </div>
                                <div className="detail-item">
                                    <label>IP Address:</label>
                                    <span>{alert.ipAddress || "N/A"}</span>
                                </div>
                                <div className="detail-item">
                                    <label>Vendor:</label>
                                    <span>{alert.vendor}</span>
                                </div>
                                <div className="detail-item">
                                    <label>Time:</label>
                                    <span>{new Date(alert.timestamp).toLocaleString()}</span>
                                </div>
                            </div>

                            {!alert.isResolved && (
                                <div className="alert-actions">
                                    <button
                                        className="action-btn investigate"
                                        onClick={() => handleResolveAlert(alert._id, "Investigate")}
                                    >
                                        Investigate
                                    </button>
                                    <button
                                        className="action-btn block"
                                        onClick={() => handleResolveAlert(alert._id, "Block")}
                                    >
                                        Block Device
                                    </button>
                                    <button
                                        className="action-btn dismiss"
                                        onClick={() => handleResolveAlert(alert._id, "None")}
                                    >
                                        Dismiss
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AlertsPanel;
