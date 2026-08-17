import "../styles/About.css";

import profileImage from "../assets/profile.png";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-left">

        <h2>About Me</h2>

        <p>
          I'm a Digital Media and UX/UI Design student passionate about
          creating clean, user-friendly digital experiences.
        </p>

        <p>
          I enjoy combining design and development to build responsive
          interfaces that are both functional and visually appealing.
        </p>

      </div>


      <div className="about-right">
        <img src={profileImage} alt="Jeniecia" />
      </div>

    </section>
  );
}

export default About;