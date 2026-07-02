import "./Topbar.css";

import { FaBell } from "react-icons/fa";

function Topbar(){

    return(

        <header className="topbar">

            <h2>Admin Dashboard</h2>

            <div className="topbar-right">

                <FaBell/>

                <span>Admin</span>

            </div>

        </header>

    );

}

export default Topbar;