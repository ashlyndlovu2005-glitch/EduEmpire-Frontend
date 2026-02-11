import { useState } from "react";
import "../styles/teacher.css";

export default function PrimaryTeacher() {
    const [tab, setTab] = useState("courses");

    return (
        <div className="teacher-container">

            <aside className="teacher-sidebar">
                <h2>👨‍🏫 Teacher</h2>
                <button onClick={() => setTab("courses")}>My Courses</button>
                <button onClick={() => setTab("students")}>My Students</button>
                <button onClick={() => setTab("upload")}>Upload Lesson</button>
                <button onClick={() => setTab("chat")}>Class Chat</button>
            </aside>

            <main className="teacher-main">
                {tab === "courses" && (
                    <>
                        <h1>My Courses</h1>
                        <div className="course-grid">
                            <div className="course-card">Maths Grade 5</div>
                            <div className="course-card">Science Grade 6</div>
                            <div className="course-card">English Grade 7</div>
                        </div>
                    </>
                )}

                {tab === "students" && <h1>My Students</h1>}
                {tab === "upload" && <h1>Upload Lesson</h1>}
                {tab === "chat" && <h1>Class Chat</h1>}
            </main>

        </div>
    );
}
