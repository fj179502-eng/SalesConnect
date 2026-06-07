import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";
import "./style/style.css";
import { FaBars, FaUser, FaSearch } from "react-icons/fa";
const Header = ({ setSidebarOpen }) => {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const handleLogout = () => {
        logout();
        navigate("/login");
    }
    const toggelSidebar = () => {
        setSidebarOpen(prev => !prev);
    }
    return (
        <header>
            <div className="mobile-toggle" onClick={toggelSidebar}>
                <FaBars />
            </div>

            <nav>
                <ul className="navigation">
                    <li><Link to="/dashboard">Home</Link> </li>
                    <li><Link to="#">Contact</Link> </li>
                </ul>
            </nav>

            <div className="header-icons">
                <span className="icon1"><FaUser /></span>
                <span className="icon1"><FaSearch /></span>
                <button className="logout-btn" onClick={handleLogout} title="Logout">
                    Logout
                </button>
            </div>

        </header>
    )
}
export default Header;