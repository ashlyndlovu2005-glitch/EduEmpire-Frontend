import { useNavigate } from "react-router-dom";
import "../styles/role.css";

export default function PrimaryChooseRole() {
    const navigate = useNavigate();

    const roles = [
        { title: "Student", desc: "Join classes and learn", icon: "🎒", route: "/primary/student" },
        { title: "Teacher", desc: "Create lessons & manage classes", icon: "🧑‍🏫", route: "/primary/teacher" },
        { title: "Admin", desc: "Manage the entire school", icon: "🏫", route: "/primary/admin" }
    ];

    return (
        <div className="role-container">
            <h1>Primary School</h1>
            <p>Select your role</p>

            <div className="role-grid">
                {roles.map((r) => (
                    <div key={r.title} className="role-card" onClick={() => navigate(r.route)}>
                        <div className="icon">{r.icon}</div>
                        <h3>{r.title}</h3>
                        <span>{r.desc}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
