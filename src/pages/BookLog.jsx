import "../styles/ProjectDetails.css";

import bookLog from "../assets/book-log-card.png";

function BookLog() {
  return (
    <main className="project-detail">

      {/* Back link */}
      <a href="/#projects" className="back-link">
        ← Back to Work
      </a>

      {/* =========================
          PROJECT HERO
      ========================= */}
      <section className="project-detail-hero">

        <div className="project-detail-heading">

          <p className="project-eyebrow">
            01 / WEB DESIGN & DEVELOPMENT
          </p>

          <h1>
            Jeniecia's
            <br />
            Book Log
          </h1>

          <p className="project-detail-intro">
            A digital reading companion designed to help readers
            discover books, organize their personal library, track
            their reading progress, and connect through shared
            reviews and recommendations.
          </p>

        </div>

        <div className="project-detail-image">
          <img
            src={bookLog}
            alt="Jeniecia's Book Log project preview"
          />
        </div>

      </section>

{/* =========================
    PROJECT SNAPSHOT
========================= */}
<div className="project-snapshot">

  <div>
    <span>ROLE</span>
    <strong>UI/UX Designer + Developer</strong>
  </div>

  <div>
    <span>PLATFORM</span>
    <strong>Web</strong>
  </div>

  <div>
    <span>TOOLS</span>
    <strong>HTML • CSS • JavaScript</strong>
  </div>

  <div>
    <span>TYPE</span>
    <strong>Personal Project</strong>
  </div>

</div>

      {/* =========================
          PROJECT INFO
      ========================= */}
      <section className="project-overview">

        <div className="project-overview-label">
          <p>01 • OVERVIEW</p>
        </div>

        <div className="project-overview-content">

          <p>
            Jeniecia's Book Log was created as a digital space for
            readers to discover books, keep track of their reading,
            and build their own personal library.
          </p>

          <p>
            I wanted the experience to feel more personal than a
            traditional book database while also creating a sense
            of community. Readers can share their thoughts on books
            and see reviews from other users.
          </p>

        </div>

      </section>


      {/* =========================
          THE PROBLEM
      ========================= */}
      <section className="project-section">

        <div className="project-section-number">
          02
        </div>

        <div className="project-section-content">

          <h2>The Problem</h2>

          <p>
            Keeping track of books across different platforms can
            become difficult. Readers may have books they want to
            read, books they are currently reading, and completed
            books spread across notes, apps, or physical lists.
          </p>

          <p>
            I also wanted to make book discovery feel more personal.
            Instead of relying only on book descriptions and ratings,
            readers could share their own experiences and discover
            what other readers thought about the same books.
          </p>

        </div>

      </section>


      {/* =========================
          THE SOLUTION
      ========================= */}
      <section className="project-section project-section-highlight">

        <div className="project-section-number">
          03
        </div>

        <div className="project-section-content">

          <h2>The Solution</h2>

          <p>
            Book Log combines book discovery, personal library
            management, reading progress, and community reviews
            into one experience. Users can search for books, save
            them to their library, organize their reading status,
            and share their thoughts with other readers.
          </p>

          <div className="feature-list">

            <div>
              <span>01</span>
              <h3>Book Discovery</h3>
              <p>
                Search for books using the Google Books API and
                discover new titles to add to your library.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Personal Library</h3>
              <p>
                Save books and organize your personal collection
                based on your reading status.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Reading Progress</h3>
              <p>
                Keep track of books you want to read, are currently
                reading, and have finished.
              </p>
            </div>

            <div>
              <span>04</span>
              <h3>Community Reviews</h3>
              <p>
                Share ratings and personal thoughts about books
                and see reviews shared by other readers.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* =========================
          DESIGN & DEVELOPMENT
      ========================= */}
      <section className="project-section">

        <div className="project-section-number">
          04
        </div>

        <div className="project-section-content">

          <h2>Design & Development</h2>

          <p>
            The interface was designed with a focus on simplicity,
            clear navigation, and making the user's reading
            collection the main focus of the experience.
          </p>

          <p>
            I used HTML, CSS, and JavaScript to build the interface,
            integrated the Google Books API for book discovery, and
            used Firebase to store and share community reviews
            across users.
          </p>

          <p>
            Local Storage was used to maintain each reader's personal
            library, while Firebase allows shared review data to be
            accessible to the wider Book Log community.
          </p>

        </div>

      </section>


     {/* =========================
        TECHNOLOGY
      ========================= */}
<section className="project-section">

  <div className="project-section-number">
    05 • TECHNOLOGY
  </div>

  <div className="project-section-content">

    <h2>
      Built for a personal reading experience.
    </h2>

    <p>
      Book Log combines front-end development, external APIs, and
      cloud-based data to create an interactive reading experience.
    </p>

    <div className="tech-list">
      <span>HTML</span>
      <span>CSS</span>
      <span>JavaScript</span>
      <span>Google Books API</span>
      <span>Firebase</span>
      <span>Local Storage</span>
    </div>

  </div>

</section>
{/* =========================
    REFLECTION
========================= */}
<section className="project-section">

  <div className="project-section-number">
    06 • REFLECTION
  </div>

  <div className="project-section-content">

    <h2>
      Designing beyond the interface.
    </h2>

    <p>
      Building Book Log helped me understand how design decisions
      extend beyond the visual interface. I had to think about how
      readers discover books, organize their collections, and interact
      with content created by other users.
    </p>

    <p>
      The project also gave me experience working with APIs, persistent
      data, and Firebase while considering how those technical decisions
      affect the overall user experience.
    </p>

  </div>

</section>

      {/* =========================
          LINKS
      ========================= */}
      <section className="project-actions">

        <a
          href="https://jeniecia-book-log.web.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-action-primary"
        >
          View Live Site ↗
        </a>

        <a
          href="https://github.com/jenieciajae/Book-Log"
          target="_blank"
          rel="noopener noreferrer"
          className="project-action-secondary"
        >
          View GitHub ↗
        </a>

      </section>


      {/* =========================
          NEXT PROJECT
      ========================= */}
      <section className="next-project">

        <p>
          NEXT PROJECT
        </p>

        <a href="/projects/music-player">
          Music Player →
        </a>

      </section>

    </main>
  );
}

export default BookLog;