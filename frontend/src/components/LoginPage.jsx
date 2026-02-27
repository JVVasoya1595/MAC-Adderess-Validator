import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import "./LoginPage.css";

function LoginPage({ onLogin }) {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                // Login request
                if (!formData.email || !formData.password) {
                    toast.error("Please fill in all fields");
                    setLoading(false);
                    return;
                }

                const response = await axios.post(
                    "http://localhost:5000/api/auth/login",
                    {
                        email: formData.email,
                        password: formData.password,
                    },
                    { timeout: 5000 }
                );

                if (response.data.token) {
                    localStorage.setItem("token", response.data.token);
                    localStorage.setItem("user", JSON.stringify(response.data.user));
                    toast.success("Login successful!");
                    onLogin(response.data.user);
                }
            } else {
                // Register request
                if (!formData.username || !formData.email || !formData.password) {
                    toast.error("Please fill in all fields");
                    setLoading(false);
                    return;
                }

                const response = await axios.post(
                    "http://localhost:5000/api/auth/register",
                    {
                        username: formData.username,
                        email: formData.email,
                        password: formData.password,
                    },
                    { timeout: 5000 }
                );

                toast.success("Account created! Please login now.");
                setIsLogin(true);
                setFormData({
                    username: "",
                    email: "",
                    password: "",
                });
            }
        } catch (err) {
            const errorMsg =
                err.response?.data?.message ||
                err.message ||
                "Something went wrong";
            toast.error(errorMsg);
            console.error("Auth error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <div className="login-header">
                    <h1>🛡️</h1>
                    <h2>Network Analyzer</h2>
                </div>

                <form onSubmit={handleSubmit}>
                    <h3>{isLogin ? "Login" : "Create Account"}</h3>

                    {!isLogin && (
                        <div className="form-group">
                            <label>Username</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Choose a username"
                                value={formData.username}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>

                    <button type="submit" disabled={loading} className="submit-btn">
                        {loading ? "Processing..." : isLogin ? "Login" : "Create Account"}
                    </button>
                </form>

                <div className="login-footer">
                    <p>
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button
                            type="button"
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setFormData({
                                    username: "",
                                    email: "",
                                    password: "",
                                });
                            }}
                            className="toggle-link"
                        >
                            {isLogin ? "Sign up" : "Login"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
