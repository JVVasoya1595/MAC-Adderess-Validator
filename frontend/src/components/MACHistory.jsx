import React, { useEffect, useState } from "react";
import api from "../services/api";
import { formatMAC } from "../utils/macUtils";

function MACHistory({ refreshTrigger, onSelectMac }) {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, [refreshTrigger]);

    const fetchHistory = async () => {
        try {
            const res = await api.get("/history");
            setHistory(res.data);
        } catch (error) {
            console.error("Failed to fetch history");
        }
    };

    return (
        <div className="card history-card">
            <h3>RECENT CHECKS</h3>
            {history.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)' }}>No history yet.</p>
            ) : (
                <ul className="history-list">
                    {history.map((item) => (
                        <li
                            key={item._id}
                            className="history-item hover-effect"
                            onClick={() => onSelectMac(item.address)}
                        >
                            <span className="history-mac">{item.address}</span>
                            <div className="history-meta">
                                <span className={`history-status ${item.isValid ? "valid" : "invalid"}`}>
                                    {item.isValid ? "Valid" : "Invalid"}
                                </span>
                                <span className="badge">{item.type}</span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                    {new Date(item.date).toLocaleTimeString()}
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default MACHistory;
