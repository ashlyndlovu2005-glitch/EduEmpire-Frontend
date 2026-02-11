import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "../styles/home.css";

export default function Home() {
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className={`dashboard ${sidebarOpen ? "sidebar-open" : ""}`}>

            {/* Mobile dark overlay */}
            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
            )}

            <Sidebar isOpen={sidebarOpen} close={() => setSidebarOpen(true)} />

            <div className="home">

                {/* Top bar */}
                <div className="home-top">
                    <button
                        className="menu-btn"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        ☰
                    </button>
                </div>

                <div className="home-left">
                    <h1>
                        Your School.<br />
                        <span>Your Digital Empire.</span>
                    </h1>

                    <p>
                        A powerful learning platform for schools, teachers and students.
                        Manage classrooms, create courses and grow your education brand.
                    </p>

                    <div className="home-buttons">
                        <button className="primary" onClick={() => navigate("/choose")}>
                            Enter School
                        </button>
                        <button className="secondary" onClick={() => navigate("/profile")}>
                            Profile
                        </button>
                    </div>
                </div>

                <div className="home-right">
                    <div className="status-card">
                        <h3>Platform Status</h3>

                        <div className="stat">
                            <span>Schools</span>
                            <span className="active">Connected</span>
                        </div>

                        <div className="stat">
                            <span>Teachers</span>
                            <span className="active">Active</span>
                        </div>

                        <div className="stat">
                            <span>Students</span>
                            <span className="active">Learning</span>
                        </div>

                        <div className="stat">
                            <span>Payments</span>
                            <span className="green">Enabled</span>
                        </div>

                        <small>Secure • Private • Scalable</small>
                    </div>
                </div>

            </div>
        </div>
    );
}
