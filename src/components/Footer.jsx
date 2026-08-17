import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-content">

        <p className="footer-eyebrow">
          LET'S CONNECT
        </p>

        <h2>
          Let's create something
          <span> great.</span>
        </h2>

        <p className="footer-description">
          Have a project, opportunity, or just want to say hello?
          I'd love to hear from you.
        </p>

        <a
          href="mailto:Jenieciajae66@gmail.com"
          className="footer-email"
        >
          Jenieciajae66@gmail.com ↗
        </a>

        <div className="footer-socials">

          <a
            href="https://github.com/jenieciajae"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/jeniecia-williams-578804371/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Jeniecia Williams</p>

        <p>Designed & built by Jeniecia Williams</p>
      </div>

    </footer>
  );
}

export default Footer;