import "./Navbar.css";
import logo from "../../assets/images/logo.jpg";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="#home" className="nav-brand">
          <img
            src={logo}
            alt="Jama'at al-Tawheed Logo"
            className="nav-logo"
          />

          <div className="nav-brand-text">
            <h2>Jama'at al-Tawheed</h2>
            <span>Kazimar Street</span>
          </div>
        </a>

        {/* Navigation */}
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#activities">Activities</a>
          <a href="#videos">Videos</a>
          <a href="#gallery">Gallery</a>
          <a href="#announcement">Announcements</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* YouTube Button */}
        <a
          href="https://www.youtube.com/@Jamaatal-Tawheed"
          target="_blank"
          rel="noopener noreferrer"
          className="youtube-btn"
        >
          YouTube
        </a>

      </div>
    </header>
  );
}

export default Navbar;