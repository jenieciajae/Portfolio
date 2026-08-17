import "../styles/About.css";

import profileImage from "../assets/profile.png";

function About() {
  return (
    <main className="about-page">

      {/* =========================
          ABOUT INTRO
      ========================= */}

      <section className="about">

        <div className="about-left">

          <p className="about-eyebrow">
            A LITTLE ABOUT ME
          </p>

          <h1>
            Designing with
            <span> purpose.</span>
          </h1>

          <p className="about-intro">
            I'm a Digital Media and UX/UI Design student passionate about
            creating clean, thoughtful digital experiences.
          </p>

          <p>
            I enjoy combining design and development to build responsive
            interfaces that are both functional and visually appealing.
            My goal is to create experiences that feel intuitive while
            still having personality.
          </p>

        </div>

        <div className="about-right">
          <div className="about-image">
            <img src={profileImage} alt="Jeniecia Williams" />
          </div>
        </div>

      </section>


      {/* =========================
          WHAT I DO
      ========================= */}

      <section className="about-skills">

        <div className="about-section-heading">
          <p>WHAT I DO</p>
          <span>MY APPROACH</span>
        </div>

        <div className="skill-grid">

          <article className="skill-card">
            <span>01</span>
            <h2>UI/UX Design</h2>
            <p>
              Creating user-centered interfaces with a focus on
              usability, visual hierarchy, and thoughtful interaction.
            </p>
          </article>

          <article className="skill-card">
            <span>02</span>
            <h2>Front-End Development</h2>
            <p>
              Turning designs into responsive, functional interfaces
              using modern web technologies.
            </p>
          </article>

          <article className="skill-card">
            <span>03</span>
            <h2>Mobile Design</h2>
            <p>
              Designing and building mobile experiences that are
              intuitive, accessible, and easy to use.
            </p>
          </article>

        </div>

      </section>


      {/* =========================
          CONTACT
      ========================= */}

      <section className="about-contact">

        <p className="about-eyebrow">
          HAVE A PROJECT?
        </p>

        <h2>
          Let's talk.
        </h2>

        <p>
          I'm always open to new opportunities, collaborations,
          and conversations about design and development.
        </p>

        <a
          href="mailto:Jenieciajae66@gmail.com"
          className="about-contact-button"
        >
          Get in touch ↗
        </a>

      </section>

    </main>
  );
}

export default About;