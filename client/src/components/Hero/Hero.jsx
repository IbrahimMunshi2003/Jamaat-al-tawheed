import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <span className="hero-badge">
          Official Website
        </span>

        <h1>Jama'at al-Tawheed</h1>

        <h2>Kazimar Street</h2>

        <p>
          Calling to Tawheed upon the Qur'an and
          Authentic Sunnah with wisdom,
          sincerity and compassion.
        </p>

        <div className="hero-buttons">

          <a
            href="https://www.youtube.com/@Jamaatal-Tawheed"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-btn"
          >
            Watch Lectures
          </a>

          <a
            href="#about"
            className="secondary-btn"
          >
            Learn More
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;