import React, { useState, useEffect, useRef } from "react";
import api from "../services/api";
import toast from 'react-hot-toast';
import {
    isValidMAC,
    getMACInfo,
    formatMAC
} from "../utils/macUtils";

// -- Explanation Component -- 
const ExplanationPanel = ({ title, type, data, onClose }) => {
    if (!data) return null;

    return (
        <div className="explanation-panel">
            <div className="explanation-header">
                <h4>Study Mode: {title}</h4>
                <button onClick={onClose} className="close-btn">×</button>
            </div>

            <div className="explanation-content">
                {renderExplanationContent(type, data)}
            </div>
        </div>
    );
};

const renderExplanationContent = (type, data) => {
    switch (type) {
        case 'binary':
            return (
                <div>
                    <p className="concept-text">
                        <strong>Concept:</strong> MAC addresses are 48-bit numbers, typically represented as 6 pairs of Hexadecimal digits.
                    </p>
                    <div className="math-step">
                        <h5>Hex to Binary</h5>
                        <p>Each Hex character represents 4 bits. Each pair (octet) represents 8 bits.</p>
                        <table className="binary-table">
                            <thead>
                                <tr><th>Hex</th><th>Binary</th></tr>
                            </thead>
                            <tbody>
                                <tr><td>0</td><td>0000</td></tr>
                                <tr><td>F</td><td>1111</td></tr>
                                <tr><td>A</td><td>1010</td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        case 'oui':
            return (
                <div>
                    <p className="concept-text">
                        <strong>OUI (Organizationally Unique Identifier):</strong> The first 3 bytes (24 bits) of a MAC address identify the manufacturer (Vendor).
                    </p>
                    <div className="math-step box-step">
                        <div>
                            <span className="label">OUI Portion:</span>
                            <span className="mono highlight">{data.oui}</span>
                        </div>
                        <p style={{ marginTop: '1rem' }}>
                            This is assigned by IEEE to vendors like Apple, Cisco, Dell, etc.
                        </p>
                    </div>
                </div>
            );
        case 'nic':
            return (
                <div>
                    <p className="concept-text">
                        <strong>Network Interface Controller (NIC) Specific:</strong> The last 3 bytes (24 bits) are assigned by the vendor to the specific device.
                    </p>
                    <div className="math-step box-step">
                        <div>
                            <span className="label">NIC Portion:</span>
                            <span className="mono highlight">{data.nic}</span>
                        </div>
                        <p style={{ marginTop: '1rem' }}>
                            This ensures every device from that vendor has a unique ID.
                        </p>
                    </div>
                </div>
            );
        case 'type':
            return (
                <div>
                    <p className="concept-text">
                        <strong>Transmission Type:</strong> Determining if the address is Unicast (one-to-one) or Multicast (one-to-many).
                    </p>
                    <p>It is determined by the <strong>Least Significant Bit (LSB)</strong> of the very first byte.</p>

                    <div className="math-step box-step">
                        <p>First Byte (Hex): <strong>{data.formatted.substring(0, 2)}</strong></p>
                        <p>First Byte (Bin): <strong>{data.firstByteBin}</strong></p>
                        <div style={{ marginTop: '0.5rem', borderTop: '1px solid gray', paddingTop: '0.5rem' }}>
                            <p>Look at the last bit: <strong className="highlight">{data.firstByteBin.slice(-1)}</strong></p>
                        </div>
                    </div>
                    <ul>
                        <li><strong>0</strong> = Unicast (Physical Device)</li>
                        <li><strong>1</strong> = Multicast (Group of devices)</li>
                    </ul>
                </div>
            );
        case 'admin':
            return (
                <div>
                    <p className="concept-text">
                        <strong>Administration Status:</strong> Checks if the MAC is globally unique (burned-in) or locally assigned (software override).
                    </p>
                    <p>It is determined by the <strong>2nd Least Significant Bit</strong> of the first byte.</p>

                    <div className="math-step box-step">
                        <p>First Byte (Bin): <strong>{data.firstByteBin}</strong></p>
                        <div style={{ marginTop: '0.5rem', borderTop: '1px solid gray', paddingTop: '0.5rem' }}>
                            <p>Look at the 2nd to last bit: <strong className="highlight">{data.firstByteBin.slice(-2, -1)}</strong></p>
                        </div>
                    </div>
                    <ul>
                        <li><strong>0</strong> = Universally Administered (OUI Enforced)</li>
                        <li><strong>1</strong> = Locally Administered (Custom/Random)</li>
                    </ul>
                </div>
            );
        default:
            return <p>Select an item to see its explanation.</p>;
    }
};

function MACForm({ refresh, selectedMac }) {

    const [mac, setMac] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [analysis, setAnalysis] = useState(null);
    const [explanation, setExplanation] = useState(null);
    const visualRef = useRef(null);

    useEffect(() => {
        if (selectedMac) {
            setMac(selectedMac);
            requestAnimationFrame(() => handleSubmit(selectedMac));
            toast("Loaded from History");
        }
    }, [selectedMac]);

    const performAnalysis = (input) => {
        if (!input) {
            setAnalysis(null);
            return;
        }

        const isValid = isValidMAC(input);
        const info = getMACInfo(input);

        let blocks = [];
        if (info) {
            blocks = info.formatted.split(':').map(part => ({ value: part, status: 'valid' }));
        } else {
            // Primitive split for invalid visualization
            blocks = input.split(/[:.-]/).map(part => ({ value: part, status: 'invalid' }));
        }

        setAnalysis({
            isValid,
            blocks,
            info
        });
        return isValid;
    };

    const handleSubmit = async (overrideMac = null) => {
        const inputToProcess = overrideMac || mac;

        if (!inputToProcess.trim()) {
            toast.error("Please enter a MAC address");
            return;
        }

        setLoading(true);
        setExplanation(null);

        const validLocal = performAnalysis(inputToProcess);

        if (!validLocal) {
            setResult({ isValid: false });
            toast.error("Invalid MAC Format");
            setLoading(false);
            return;
        }

        // Standardize the MAC before sending to backend
        const formattedMac = formatMAC(inputToProcess);

        try {
            // Send the formatted/clean MAC to the backend
            const res = await api.post("/validate", { address: formattedMac });
            setResult(res.data);

            if (res.data.isValid) {
                toast.success(`Valid ${res.data.type}!`);
            } else {
                toast.error("Invalid MAC Address");
            }

            if (refresh) refresh();

            setTimeout(() => {
                if (visualRef.current) {
                    visualRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);

        } catch (error) {
            console.error("API Error:", error);
            // Show more specific error if available
            const msg = error.response?.data?.message || "Validation Error - Check Backend Connection";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setMac("");
        setResult(null);
        setAnalysis(null);
        setExplanation(null);
        toast("Cleared");
    };

    const showExplain = (type, title) => {
        if (explanation && explanation.type === type) {
            setExplanation(null);
        } else {
            setExplanation({ type, title });
            toast(`Viewing: ${title}`, { duration: 1500 });
        }
    };

    const handleInputChange = (e) => {
        let val = e.target.value;

        // Remove non-hex characters
        const clean = val.replace(/[^0-9A-Fa-f]/g, '');

        // Limit to 12 hex characters
        if (clean.length > 12) return;

        // Auto-format: AA:BB:CC...
        // This regex inserts a colon after every 2 characters if followed by another character
        // equivalent to chunks of 2 joined by colon
        const formatted = clean.match(/.{1,2}/g)?.join(':') || '';

        setMac(formatted.toUpperCase());

        if (analysis) setAnalysis(null);
        if (result) setResult(null);
        setExplanation(null);
    };

    return (
        <div className="card form-card">
            <h2>MAC Validator</h2>

            <div className="input-group">
                <input
                    type="text"
                    value={mac}
                    onChange={handleInputChange}
                    placeholder="Enter MAC (e.g. 00:1A:2B:3C:4D:5E)"
                    className="input-field"
                    disabled={loading}
                    maxLength={17}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                />

                <button
                    onClick={() => handleSubmit()}
                    className="btn-primary"
                    disabled={loading}
                    style={{ opacity: loading ? 0.7 : 1 }}
                >
                    {loading ? "Checking..." : "Validate"}
                </button>

                <button onClick={handleClear} className="btn-secondary">
                    Clear
                </button>
            </div>

            {analysis && analysis.isValid && analysis.info && (
                <div className="visual-validation" ref={visualRef}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                            Visual Analysis
                        </h3>
                    </div>

                    {/* Visualizer Blocks */}
                    <div className="mac-visualizer">
                        {analysis.blocks.map((block, i) => (
                            <React.Fragment key={i}>
                                <div className={`mac-block ${block.status}`} style={{ borderBottom: i < 3 ? '3px solid #22d3ee' : '3px solid #4ade80' }}>
                                    {block.value}
                                </div>
                                {i < analysis.blocks.length - 1 && (
                                    <span className="delimiter">:</span>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#000000', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', gap: '1rem', textTransform: 'uppercase', fontWeight: 700, opacity: 0.6 }}>
                        <span>└── OUI (Vendor) ──┘</span>
                        <span>└── NIC (Device) ──┘</span>
                    </div>

                    {/* Info Badges */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <div className="info-badge clickable" onClick={() => showExplain('oui', 'OUI (Vendor)')}>
                                OUI: {analysis.info.oui}
                            </div>
                            {/* Vendor Name Badge */}
                            {analysis.info.vendor && (
                                <div className="info-badge">
                                    {analysis.info.vendor}
                                </div>
                            )}
                            <div className="info-badge clickable" onClick={() => showExplain('type', 'Unicast/Multicast')}>
                                {analysis.info.type}
                            </div>
                            <div className="info-badge clickable" onClick={() => showExplain('admin', 'Admin Status')}>
                                {analysis.info.adminType}
                            </div>
                        </div>

                        {/* Explanation Render */}
                        {explanation && (
                            <div style={{ width: '100%' }}>
                                <ExplanationPanel
                                    title={explanation.title}
                                    type={explanation.type}
                                    data={analysis.info}
                                    onClose={() => setExplanation(null)}
                                />
                            </div>
                        )}
                    </div>

                    {/* Advanced Section */}
                    <div className="advanced-section">
                        <div className="binary-box clickable" onClick={() => showExplain('binary', 'Binary Representation')}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <h4>Binary Visualization</h4>
                                <span>{explanation?.type === 'binary' ? '-' : '+'}</span>
                            </div>
                            <div className="binary-stream" style={{ fontSize: '0.9rem' }}>
                                {analysis.info.binary}
                            </div>
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}

export default MACForm;
