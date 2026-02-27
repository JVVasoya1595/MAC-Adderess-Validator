import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import "./DeviceList.css";

function DeviceList() {
    const [devices, setDevices] = useState([]);
    const [selectedDevice, setSelectedDevice] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showTrustModal, setShowTrustModal] = useState(false);
    const [trustFormData, setTrustFormData] = useState({
        deviceName: "",
        owner: "",
        notes: "",
    });
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchDevices();
    }, []);

    const fetchDevices = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/devices/",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setDevices(response.data);
        } catch (err) {
            toast.error("Failed to fetch devices");
        } finally {
            setLoading(false);
        }
    };

    const fetchDeviceDetails = async (mac) => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/devices/${mac}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setSelectedDevice(response.data);
        } catch (err) {
            toast.error("Failed to fetch device details");
        }
    };

    const handleTrustDevice = async () => {
        if (!selectedDevice) return;

        try {
            await axios.post(
                "http://localhost:5000/api/devices/trusted/add",
                {
                    macAddress: selectedDevice.device.macAddress,
                    ipAddress: selectedDevice.device.ipAddress,
                    deviceName: trustFormData.deviceName,
                    owner: trustFormData.owner,
                    notes: trustFormData.notes,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Device added to trusted list");
            setShowTrustModal(false);
            setTrustFormData({ deviceName: "", owner: "", notes: "" });
            fetchDevices();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to trust device");
        }
    };

    if (loading) return <div className="loading">Loading devices...</div>;

    return (
        <div className="device-list">
            <h2>Network Devices</h2>
            <p className="device-count">Total Devices: {devices.length}</p>

            <div className="device-grid">
                {devices.map((device) => (
                    <div
                        key={device.macAddress}
                        className={`device-card ${device.isTrusted ? "trusted" : ""}`}
                        onClick={() => fetchDeviceDetails(device.macAddress)}
                    >
                        <div className="device-header">
                            <h3>{device.vendor || "Unknown Device"}</h3>
                            {device.isTrusted && <span className="trusted-badge">✓ Trusted</span>}
                        </div>
                        <p><strong>MAC:</strong> {device.macAddress}</p>
                        <p><strong>IP:</strong> {device.ipAddress}</p>
                        <p><strong>Status:</strong> <span className={device.status.toLowerCase()}>{device.status}</span></p>
                        <p><strong>First Seen:</strong> {new Date(device.firstSeen).toLocaleString()}</p>
                    </div>
                ))}
            </div>

            {selectedDevice && (
                <div className="device-details-modal">
                    <div className="modal-content">
                        <button className="close-btn" onClick={() => setSelectedDevice(null)}>✕</button>
                        <h3>Device Details</h3>
                        <div className="details-grid">
                            <div>
                                <label>MAC Address:</label>
                                <p>{selectedDevice.device.macAddress}</p>
                            </div>
                            <div>
                                <label>IP Address:</label>
                                <p>{selectedDevice.device.ipAddress}</p>
                            </div>
                            <div>
                                <label>Vendor:</label>
                                <p>{selectedDevice.device.vendor}</p>
                            </div>
                            <div>
                                <label>Status:</label>
                                <p>{selectedDevice.device.status}</p>
                            </div>
                            <div>
                                <label>Connections:</label>
                                <p>{selectedDevice.device.connectionCount}</p>
                            </div>
                            <div>
                                <label>Last Seen:</label>
                                <p>{new Date(selectedDevice.device.lastSeen).toLocaleString()}</p>
                            </div>
                        </div>

                        <h4>Connection History</h4>
                        <div className="history-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Event</th>
                                        <th>Timestamp</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {selectedDevice.history.slice(0, 5).map((log, idx) => (
                                        <tr key={idx}>
                                            <td>{log.event}</td>
                                            <td>{new Date(log.timestamp).toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {!selectedDevice.device.isTrusted && (
                            <button
                                className="trust-btn"
                                onClick={() => setShowTrustModal(true)}
                            >
                                Add to Trusted Devices
                            </button>
                        )}
                    </div>
                </div>
            )}

            {showTrustModal && (
                <div className="trust-modal">
                    <div className="modal-content">
                        <h3>Add to Trusted Devices</h3>
                        <input
                            type="text"
                            placeholder="Device Name"
                            value={trustFormData.deviceName}
                            onChange={(e) => setTrustFormData({ ...trustFormData, deviceName: e.target.value })}
                        />
                        <input
                            type="text"
                            placeholder="Owner"
                            value={trustFormData.owner}
                            onChange={(e) => setTrustFormData({ ...trustFormData, owner: e.target.value })}
                        />
                        <textarea
                            placeholder="Notes"
                            value={trustFormData.notes}
                            onChange={(e) => setTrustFormData({ ...trustFormData, notes: e.target.value })}
                        ></textarea>
                        <div className="modal-buttons">
                            <button onClick={handleTrustDevice} className="confirm-btn">Confirm</button>
                            <button onClick={() => setShowTrustModal(false)} className="cancel-btn">Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DeviceList;
