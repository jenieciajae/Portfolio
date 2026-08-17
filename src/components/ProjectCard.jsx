import "../styles/ProjectCard.css";

function ProjectCard({
  number,
  title,
  className,
  description,
  image,
  tech,
  link,
  github,
  demo,
}) {
  return (
    <article className={`project-card project-${className}`}>

      <a href={link} className="project-image-link">
        <div className="project-image">
          <img
            src={image}
            alt={`${title} project preview`}
          />
        </div>
      </a>

      <div className="project-info">

        <div className="project-meta">
          <span>UI/UX</span>
          <span>•</span>
          <span>PROJECT</span>
        </div>

        <h3>{title}</h3>

        <p className="project-description">
          {description}
        </p>

        <p className="tech">
          {tech}
        </p>

        <div className="project-links">
          <a href={link}>
            View Case Study →
          </a>
        </div>

      </div>
    </article>
  );
}

export default ProjectCard;