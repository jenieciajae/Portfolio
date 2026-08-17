import "../styles/ProjectDetails.css";

import rootedLogo from "../assets/rooted/logoo.png";
import Home from "../assets/rooted/Home.PNG";
import Details from "../assets/rooted/Details.PNG";
import Identify from "../assets/rooted/Identify.PNG";
import Search from "../assets/rooted/Search.PNG";
import Stats from "../assets/rooted/Stats.PNG";

function PlantApp() {
  return (
    <main className="project-detail">

      {/* Back */}
      <a href="/" className="back-link">
  ← Back to My Work
</a>


      {/* Hero */}
      <section className="project-detail-hero">

        <div className="project-detail-heading">

          <p className="project-eyebrow">
            MOBILE APP • UI/UX + DEVELOPMENT
          </p>

          <h1>Rooted</h1>

          <p className="project-detail-intro">
  Rooted is a mobile plant-care app I designed and developed to make
  everyday plant care easier. Users can build a personal plant
  collection, track watering, identify plants, receive care reminders,
  and explore plant-specific information in one place.
</p>

        </div>


        <div className="project-detail-image rooted-hero">

  <div className="rooted-hero-content">

    <img
      src={rootedLogo}
      alt="Rooted app icon"
      className="rooted-logo"
    />

    <h2>Rooted</h2>

    <p>
      Plant care, simplified.
    </p>

  </div>

</div>

      </section>
<div className="project-snapshot">

  <div>
    <span>ROLE</span>
    <strong>UI/UX Designer + Developer</strong>
  </div>

  <div>
    <span>PLATFORM</span>
    <strong>iOS / Android</strong>
  </div>

  <div>
    <span>TOOLS</span>
    <strong>Figma • React Native • Expo</strong>
  </div>

  <div>
    <span>TYPE</span>
    <strong>Personal Project</strong>
  </div>

</div>

      {/* Overview */}
      <section className="project-overview">

        <div className="project-overview-label">
          <p>01 • OVERVIEW</p>
        </div>

        <div className="project-overview-content">

          <p>
            <strong>The Problem</strong>
          </p>

          <p>
            Plant owners can struggle to keep track of different watering
            schedules and care requirements, especially when managing
            multiple plants.
          </p>

          <p>
            <strong>The Solution</strong>
          </p>

          <p>
            Rooted combines plant collection management, watering tracking,
            reminders, plant identification, and care information into one
            simple mobile experience.
          </p>

        </div>

      </section>


      {/* Role */}
      <section className="project-section">

        <div className="project-section-number">
          02 • MY ROLE
        </div>

        <div className="project-section-content">

          <h2>
            From idea to working application.
          </h2>

          <p>
            I designed and developed Rooted as a mobile plant-care experience,
            combining UI/UX design with front-end development and API
            integration.
          </p>

          <div className="feature-list">

            <div>
              <span>DESIGN</span>
              <h3>UI/UX Design</h3>
              <p>
                Designed the interface, visual system, layouts, and user
                flows with an emphasis on simplicity and accessibility.
              </p>
            </div>

            <div>
              <span>DEVELOPMENT</span>
              <h3>React Native Development</h3>
              <p>
                Built the application using React Native, Expo, and
                TypeScript.
              </p>
            </div>

            <div>
              <span>INTEGRATION</span>
              <h3>API Integration</h3>
              <p>
                Connected plant identification and plant-care APIs to bring
                real plant information into the experience.
              </p>
            </div>

            <div>
              <span>STORAGE</span>
              <h3>Persistent Data</h3>
              <p>
                Used local storage to keep users' plant collections available
                between sessions.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* Features */}
      <section className="project-section">

        <div className="project-section-number">
          03 • FEATURES
        </div>

        <div className="project-section-content">

          <h2>
            Designed around everyday plant care.
          </h2>

          <div className="feature-list">

            <div>
              <span>01</span>
              <h3>🌱 Plant Collection</h3>
              <p>
                Add and manage plants in one personal collection.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>💧 Watering Tracker</h3>
              <p>
                Track when plants were last watered and determine when they
                need attention.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>⭐ Favorites</h3>
              <p>
                Quickly access the plants users care about most.
              </p>
            </div>

            <div>
              <span>04</span>
              <h3>📷 Plant Identification</h3>
              <p>
                Identify plants using photos from the camera or gallery.
              </p>
            </div>

            <div>
              <span>05</span>
              <h3>🔔 Care Reminders</h3>
              <p>
                Notifications help users remember when their plants need
                attention.
              </p>
            </div>

            <div>
              <span>06</span>
              <h3>📊 Statistics</h3>
              <p>
                View information about the plant collection and care activity.
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* Design */}
      <section className="project-section">

        <div className="project-section-number">
          04 • VISUAL DESIGN
        </div>

        <div className="project-section-content">

          <h2>
            A calm botanical visual language.
          </h2>

          <p>
            Rooted uses a soft botanical color palette, rounded surfaces,
            and clear visual hierarchy to create an approachable plant-care
            experience.
          </p>

          <div className="project-section-highlight">

            <h3>Rooted Color Palette</h3>

            <div className="tech-list">

              <span>#123F21 Forest Green</span>
              <span>#AABD9B Sage</span>
              <span>#EA9BA1 Soft Pink</span>
              <span>#3AAE9E Teal</span>

            </div>

          </div>

        </div>

      </section>

{/* App Experience */}
<section className="project-section">

  <div className="project-section-number">
    05 • THE EXPERIENCE
  </div>

  <div className="project-section-content">

    <h2>
      Designed to make plant care feel simple.
    </h2>

    <p>
      Rooted brings everyday plant care into one organized experience,
      from discovering a new plant to keeping up with its care routine.
    </p>

    <div className="rooted-screens">

      <div className="rooted-screen">
        <img
          src={Home}
          alt="Rooted home screen"
        />
        <h3>Home</h3>
        <p>
          A personalized overview of the user's plants and daily care tasks.
        </p>
      </div>

      <div className="rooted-screen">
        <img
          src={Details}
          alt="Rooted plant details screen"
        />
        <h3>Plant Details</h3>
        <p>
          Detailed plant information including watering and light
          requirements.
        </p>
      </div>

      <div className="rooted-screen">
        <img
          src={Identify}
          alt="Rooted plant identification screen"
        />
        <h3>Plant Identification</h3>
        <p>
          Users can take or upload a photo to identify an unfamiliar plant.
        </p>
      </div>

      <div className="rooted-screen">
        <img
          src={Search}
          alt="Rooted plant search screen"
        />
        <h3>Plant Search</h3>
        <p>
          Search the plant library and add plants directly to the collection.
        </p>
      </div>

      <div className="rooted-screen">
        <img
          src={Stats}
          alt="Rooted statistics screen"
        />
        <h3>Statistics</h3>
        <p>
          A simple overview of the user's collection and plant-care activity.
        </p>
      </div>

    </div>

  </div>

</section>

      {/* Technology */}
      <section className="project-tech">

        <p className="project-eyebrow">
          06 • TECHNOLOGY
        </p>

        <div className="tech-list">

          <span>React Native</span>
          <span>Expo</span>
          <span>TypeScript</span>
          <span>React Navigation</span>
          <span>AsyncStorage</span>
          <span>Expo Notifications</span>
          <span>PlantNet API</span>
          <span>Perenual API</span>

        </div>

      </section>


      {/* Reflection */}
      <section className="project-section">

        <div className="project-section-number">
          07 • REFLECTION
        </div>

        <div className="project-section-content">

          <h2>
            What I learned.
          </h2>

          <p>
            Rooted gave me the opportunity to combine UI/UX design with
            application development. Building the project helped me think
            more intentionally about user flows, information hierarchy,
            API integration, and how design decisions translate into a
            functional mobile experience.
          </p>

        </div>

      </section>


      {/* Actions */}
      <section className="project-actions">

        <a
          href="https://github.com/jenieciajae/RootedBlank"
          target="_blank"
          rel="noreferrer"
          className="project-action-primary"
        >
          View GitHub →
        </a>

      </section>


      {/* Next */}
      <section className="next-project">

        <p>EXPLORE ANOTHER PROJECT</p>

        <a href="/">
  Back to My Work →
</a>

      </section>

    </main>
  );
}

export default PlantApp;