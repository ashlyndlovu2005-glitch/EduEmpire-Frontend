import { useState } from "react";
import "../styles/admin.css";

export default function PrimaryAdmin() {
    const [activeTab, setActiveTab] = useState("overview");

    return (
        <div className="admin-container">

            <aside className="admin-sidebar">
                <h2>🏫 EduEmpire</h2>
                <button onClick={() => setActiveTab("overview")}>Dashboard</button>
                <button onClick={() => setActiveTab("teachers")}>Teachers</button>
                <button onClick={() => setActiveTab("students")}>Students</button>
                <button onClick={() => setActiveTab("classes")}>Classes</button>
                <button onClick={() => setActiveTab("finance")}>Finance</button>
            </aside>

            <main className="admin-main">
                {activeTab === "overview" && (
                    <>
                        <h1>School Overview</h1>
                        <div className="stats">
                            <div className="card">Students <b>342</b></div>
                            <div className="card">Teachers <b>24</b></div>
                            <div className="card">Classes <b>18</b></div>
                            <div className="card">Revenue <b>$3,200</b></div>
                        </div>
                    </>
                )}

                {activeTab === "teachers" && <h2>Manage Teachers</h2>}
                {activeTab === "students" && <h2>Manage Students</h2>}
                {activeTab === "classes" && <h2>Manage Classes</h2>}
                {activeTab === "finance" && <h2>School Payments</h2>}
            </main>

        </div>
    );
}
