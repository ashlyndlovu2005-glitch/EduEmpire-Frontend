import { useNavigate } from "react-router-dom";
import "../styles/choose.css";

export default function ChoosePlatform() {
    const navigate = useNavigate();

    const platforms = [
        { title: "ECD", desc: "Early Childhood Learning", route: "/ecd", icon: "🧸" },
        { title: "Primary", desc: "Primary School Platform", route: "/primary", icon: "📘" },
        { title: "Secondary", desc: "High School Learning", route: "/secondary", icon: "🎓" },
        { title: "Tertiary", desc: "Universities & Colleges", route: "/tertiary", icon: "🏛️" },
        { title: "AI Tutor", desc: "Learn with AI", route: "/ai", icon: "🤖" },
        { title: "Private Tutors", desc: "1-on-1 Learning", route: "/tutors", icon: "👨‍🏫" }
    ];

    return (
        <div className="choose-container">
            <h1>Choose Your Learning World</h1>
            <p>Select how you want to learn on EduEmpire</p>

            <div className="platform-grid">
                {platforms.map((p) => (
                    <div key={p.title} className="platform-card" onClick={() => navigate(p.route)}>
                        <div className="icon">{p.icon}</div>
                        <h3>{p.title}</h3>
                        <span>{p.desc}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
