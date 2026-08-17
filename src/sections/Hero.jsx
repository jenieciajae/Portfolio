import "../styles/Hero.css";

import plantApp from "../assets/rooted/logoo.png";
import musicPlayer from "../assets/music-player.png";
import bookLogCard from "../assets/book-log.png";

function Hero() {
  return (
    <section className="hero">

      {/* Decorative tags */}
      <div className="hero-tag hero-tag-one">
        UI/UX DESIGN
      </div>

      <div className="hero-tag hero-tag-two">
        FRONT-END
      </div>


      {/* Main introduction */}
      <div className="hero-content">


        <h1>
          Jeniecia
          <br />
          Williams
        </h1>

        <h2>
          UI/UX Designer
          <span> & </span>
          Front-End Developer
        </h2>

        <p className="description">
          I design thoughtful digital experiences and bring them
          to life through modern front-end development.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            View My Work
          </a>

          <a
            href="/JW-Resume.pdf"
            download
            className="secondary-button"
          >
            Download Resume
          </a>
        </div>

      </div>

      {/* Project collage */}
      <div className="hero-projects">

        <div className="hero-project hero-book">
          <img
            src={bookLogCard}
            alt="Book Log project preview"
          />
        </div>

        <div className="hero-project hero-music">
          <img
            src={musicPlayer}
            alt="Music Player project preview"
          />
        </div>

        <div className="hero-project hero-plant">
          <img
            src={plantApp}
            alt="Plant App project preview"
          />
        </div>

      </div>

      {/* Scroll indicator */}
      <a href="#projects" className="scroll-indicator">
        <span>Scroll to explore</span>
        <span className="scroll-arrow">↓</span>
      </a>

    </section>
  );
}

export default Hero;