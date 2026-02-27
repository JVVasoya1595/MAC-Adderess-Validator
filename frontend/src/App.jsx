import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState("dashboard");
    const [refresh, setRefresh] = useState(false);
    const [selectedHistoryMac, setSelectedHistoryMac] = useState("");

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem("token");
        const userData = localStorage.getItem("user");
        if (token && userData) {
            setUser(JSON.parse(userData));
        }
        setLoading(false);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setCurrentPage("dashboard");
        toast.success("Logged out successfully");
    };

    const handleLogin = (userData) => {
        setUser(userData);
        setCurrentPage("dashboard");
        toast.success("Logged in successfully!");
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (!user) {
        return (
            <>
                <Toaster position="top-right" />
                <LoginPage onLogin={handleLogin} />
            </>
        );
    }

    return (
        <>
            <Toaster position="top-right" />
            <div className="app-container">
                <nav className="navbar">
                    <div className="nav-brand">
                        <h1>🛡️ Network Analyzer</h1>
                    </div>
                    <div className="nav-links">
                        <button
                            className={currentPage === "dashboard" ? "active" : ""}
                            onClick={() => setCurrentPage("dashboard")}
                        >
                            Dashboard
                        </button>
                        <button
                            className={currentPage === "devices" ? "active" : ""}
                            onClick={() => setCurrentPage("devices")}
                        >
                            Devices
                        </button>
                        <button
                            className={currentPage === "alerts" ? "active" : ""}
                            onClick={() => setCurrentPage("alerts")}
                        >
                            Alerts
                        </button>
                        <button
                            className={currentPage === "stats" ? "active" : ""}
                            onClick={() => setCurrentPage("stats")}
                        >
                            Statistics
                        </button>
                        <button
                            className={currentPage === "mac" ? "active" : ""}
                            onClick={() => setCurrentPage("mac")}
                        >
                            MAC Validator
                        </button>
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                        </button>
                    </div>
                </nav>

                <main className="main-content">
                    {currentPage === "dashboard" && <Dashboard />}
                    {currentPage === "devices" && <div className="page-content"><h2>Devices Coming Soon</h2></div>}
                    {currentPage === "alerts" && <div className="page-content"><h2>Alerts Coming Soon</h2></div>}
                    {currentPage === "stats" && <div className="page-content"><h2>Statistics Coming Soon</h2></div>}
                    {currentPage === "mac" && <div className="page-content"><h2>MAC Validator Coming Soon</h2></div>}
                </main>
            </div>
        </>
    );
}

export default App;
