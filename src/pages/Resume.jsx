import "../styles/Resume.css";

function Resume() {
  return (
    <main className="resume-page">

      {/* =========================
          RESUME HEADER
      ========================= */}

      <section className="resume-header">

        <div>
          <p className="resume-eyebrow">
            MY EXPERIENCE
          </p>

          <h1>
            Resume
          </h1>

          <p className="resume-intro">
            A look at my experience, education, skills, and
            background in UX/UI design and front-end development.
          </p>
        </div>

        <a
          href="/JW-Resume.pdf"
          download
          className="resume-download"
        >
          Download Resume ↗
        </a>

      </section>


      {/* =========================
          RESUME PREVIEW
      ========================= */}

      <section className="resume-viewer">

        <iframe
          src="/JW-Resume.pdf"
          title="Jeniecia Williams Resume"
        />

      </section>

    </main>
  );
}

export default Resume;