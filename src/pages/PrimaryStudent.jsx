import { useState } from "react";
import "../styles/student.css";

export default function PrimaryStudent() {
    const [tab, setTab] = useState("courses");
    const [open, setOpen] = useState(true);

    return (
        <div className="student-container">

            <aside className={`student-sidebar ${open ? "open" : "closed"}`}>
                <h2>🎒 Student</h2>

                <button onClick={() => setTab("courses")}>📚 Courses</button>
                <button onClick={() => setTab("lessons")}>🎥 Lessons</button>
                <button onClick={() => setTab("chat")}>💬 Chat</button>
                <button onClick={() => setTab("progress")}>📈 Progress</button>
            </aside>

            <main className="student-main">

                <div className="top-bar">
                    <button className="toggle" onClick={() => setOpen(!open)}>☰</button>
                    <h3>EduEmpire Student</h3>
                </div>

                {tab === "courses" && <h1>My Courses</h1>}
                {tab === "lessons" && <h1>Video Lessons</h1>}
                {tab === "chat" && <h1>Class Chat</h1>}
                {tab === "progress" && <h1>My Progress</h1>}

            </main>
        </div>
    );
}
