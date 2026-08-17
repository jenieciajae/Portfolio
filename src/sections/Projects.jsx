import "../styles/Project.css";
import ProjectCard from "../components/ProjectCard";

import musicPlayer from "../assets/music-player-card.png";
import plantApp from "../assets/rooted/logoo.png";;
import bookLog from "../assets/book-log-card.png";

function Projects() {
  const projects = [
  {
    number: "01",
    title: "Jeniecia's Book Log",
    className: "book-log",
    description:
      "A digital reading companion that allows users to discover books, organize their personal library, track reading progress, and share reviews.",
    image: bookLog,
    tech: "HTML • CSS • JavaScript • Google Books API • Local Storage",
    link: "/projects/book-log",
    github: "https://github.com/jenieciajae/Book-Log",
    demo: "https://jeniecia-book-log.web.app/",
  },

  {
    number: "02",
    title: "Music Player",
    className: "music-player",
    description:
      "A responsive music player built with React.",
    image: musicPlayer,
    tech: "React • CSS • JavaScript",
    link: "/projects/music-player",
    github: "https://github.com/jenieciajae/music-player",
    demo: "https://music-player-b1c1.vercel.app/",
  },

  {
    number: "03",
    title: "Plant App",
    className: "plant-app",
    description:
      "A plant tracking application.",
    image: plantApp,
    tech: "React Native • Expo",
    link: "/projects/plant-app",
    github: "#",
    demo: "#",
  },
];

  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <p>SELECTED WORK</p>
        <span>03 PROJECTS</span>
      </div>

      <div className="project-container">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            number={project.number}
            title={project.title}
            className={project.className}
            description={project.description}
            image={project.image}
            tech={project.tech}
            link={project.link}
            github={project.github}
            demo={project.demo}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;