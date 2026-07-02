import "./Sidebar.css";

import {
    FaHome,
    FaImages,
    FaVideo,
    FaCalendarAlt,
    FaBullhorn,
    FaEnvelope,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.jpg";

function Sidebar(){

    return(

        <aside className="sidebar">

            <div className="logo">

                <img src={logo} alt="Logo" />

                <h3>Jama'at al-Tawheed</h3>

            </div>

            <nav>

                <NavLink to="/admin/dashboard">
                    <FaHome/>
                    Dashboard
                </NavLink>

                <NavLink to="/admin/gallery">
                    <FaImages/>
                    Gallery
                </NavLink>

                <NavLink to="/admin/videos">
                    <FaVideo/>
                    Videos
                </NavLink>

                <NavLink to="/admin/activities">
                    <FaCalendarAlt/>
                    Activities
                </NavLink>

                <NavLink to="/admin/announcements">
                    <FaBullhorn/>
                    Announcements
                </NavLink>

                <NavLink to="/admin/messages">
                    <FaEnvelope/>
                    Messages
                </NavLink>

                <NavLink to="/admin/settings">
                    <FaCog/>
                    Settings
                </NavLink>

            </nav>

            <button className="logout">

                <FaSignOutAlt/>

                Logout

            </button>

        </aside>

    );

}

export default Sidebar;