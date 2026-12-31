import { useState } from "react";
import { projects } from "../data/projects";
import "../styles/projects.css";

export default function ProjectGallery() {
  const [activeProject, setActiveProject] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="section projects"
      aria-labelledby="projects-heading"
    >
      <div className="section-kicker">
        <span>Judene Brown</span>
        <span>Selected work</span>
      </div>

      <div className="section-heading">
        <h2 id="projects-heading">
          Selected <i>projects.</i>
        </h2>
      </div>

      <div className="projects-viewport">
        <div className="project-grid">
          {projects.map((project) => (
            <article
              className="project"
              key={project.id}
            >
              <button
                type="button"
                className={`sample ${project.id}`}
                onClick={() =>
                  setActiveProject(project.name)
                }
              >
                <span className="art">
                  {project.id === "tone" && (
                    <span className="weave" />
                  )}

                  {project.id === "food" && (
                    <span className="guide" />
                  )}

                  <span className="try">
                    {project.action}
                  </span>
                </span>

                <span className="caption">
                  <strong>{project.name}</strong>

                  <small>{project.category}</small>
                </span>
              </button>
            </article>
          ))}
        </div>

        {activeProject && (
          <p className="project-feedback" role="status">
            {activeProject} — interactive demo coming soon.
          </p>
        )}
      </div>
    </section>
  );
}