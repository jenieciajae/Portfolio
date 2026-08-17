import "../styles/ProjectDetails.css";

import musicPlayer from "../assets/music-player-card.png";

function MusicPlayer() {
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
            02 / WEB DESIGN & DEVELOPMENT
          </p>

          <h1>
            Music
            <br />
            Player
          </h1>

          <p className="project-detail-intro">
            A custom music player designed to create a simple,
            interactive listening experience with playlist
            management, playback controls, and visual feedback.
          </p>

        </div>

        <div className="project-detail-image">
          <img
            src={musicPlayer}
            alt="Music Player project preview"
          />
        </div>

      </section>


      {/* =========================
          PROJECT INFO
      ========================= */}
      <section className="project-overview">

        <div className="project-overview-label">
          <p>OVERVIEW</p>
        </div>

        <div className="project-overview-content">

          <p>
            The Music Player was created as an interactive web
            application focused on making music playback feel
            simple, visual, and easy to navigate.
          </p>

          <p>
            I wanted to build more than a static interface by
            creating a functional player where users could select
            songs, control playback, view progress, and navigate
            through a playlist.
          </p>

        </div>

      </section>


      {/* =========================
          THE PROBLEM
      ========================= */}
      <section className="project-section">

        <div className="project-section-number">
          01
        </div>

        <div className="project-section-content">

          <h2>The Problem</h2>

          <p>
            Music players can contain a lot of functionality, but
            adding too many controls or visual elements can make
            the experience feel overwhelming.
          </p>

          <p>
            I wanted to create an interface that kept the most
            important playback controls easy to find while still
            giving the player a distinct visual identity.
          </p>

        </div>

      </section>


      {/* =========================
          THE SOLUTION
      ========================= */}
      <section className="project-section project-section-highlight">

        <div className="project-section-number">
          02
        </div>

        <div className="project-section-content">

          <h2>The Solution</h2>

          <p>
            I created a component-based music player that combines
            a clean interface with functional audio controls. The
            player allows users to browse songs, control playback,
            and see where they are within the current track.
          </p>

          <div className="feature-list">

            <div>
              <span>01</span>
              <h3>Playlist</h3>
              <p>
                Browse available songs and select a track to play.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Playback Controls</h3>
              <p>
                Play, pause, and navigate through music using
                intuitive controls.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Progress Tracking</h3>
              <p>
                View and interact with the current song's playback
                progress.
              </p>
            </div>

            <div>
              <span>04</span>
              <h3>Song Information</h3>
              <p>
                Display the current song, artist, and album artwork
                while music is playing.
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
          03
        </div>

        <div className="project-section-content">

          <h2>Design & Development</h2>

          <p>
            The interface was designed around the music itself,
            using album artwork, clear controls, and a focused
            layout to create a straightforward listening
            experience.
          </p>

          <p>
            I rebuilt the player using React and Vite, breaking
            the interface into reusable components for the song
            information, playlist, controls, and progress bar.
          </p>

          <p>
            This project helped me practice managing application
            state, handling user interactions, and connecting
            interface components to functional audio playback.
          </p>

        </div>

      </section>


      {/* =========================
          TECHNOLOGY
      ========================= */}
      <section className="project-tech">

        <p className="project-eyebrow">
          BUILT WITH
        </p>

        <div className="tech-list">
          <span>React</span>
          <span>JavaScript</span>
          <span>CSS</span>
          <span>Vite</span>
          <span>HTML</span>
        </div>

      </section>


      {/* =========================
          LINKS
      ========================= */}
      <section className="project-actions">

        <a
          href="https://music-player-b1c1.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-action-primary"
        >
          View Live Site ↗
        </a>

        <a
          href="https://github.com/jenieciajae/music-player"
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

        <a href="/projects/plant-app">
          Plant App →
        </a>

      </section>

    </main>
  );
}

export default MusicPlayer;