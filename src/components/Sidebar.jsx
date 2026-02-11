import { Link } from "react-router-dom"
import { FaSchool, FaBook, FaUsers, FaComments, FaCog } from "react-icons/fa"
import "../styles/Sidebar.css"

export default function Sidebar({ isOpen, close }) {
    return (
        <div className={`sidebar ${isOpen ? "open" : ""}`}>

            <div className="sidebar-header">
                <FaSchool className="logo-icon" />
                <h2>EduEmpire</h2>
            </div>

            <nav className="sidebar-links">
                <Link to="/" onClick={close}>
                    <FaSchool /> Dashboard
                </Link>

                <Link to="/courses" onClick={close}>
                    <FaBook /> Courses
                </Link>

                <Link to="/community" onClick={close}>
                    <FaUsers /> Community
                </Link>

                <Link to="/chat" onClick={close}>
                    <FaComments /> Live Chat
                </Link>

                <Link to="/admin" onClick={close}>
                    <FaCog /> Admin
                </Link>
            </nav>

            <div className="sidebar-footer">
                <small>© 2026 EduEmpire</small>
            </div>

        </div>
    )
}
