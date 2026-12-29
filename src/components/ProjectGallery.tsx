import { useRef, useState } from "react";
import { projects } from "../data/projects";
import "../styles/projects.css";

export default function ProjectGallery() {
  const stripRef = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState(
    "Explore the collection"
  );

  const [activeProject, setActiveProject] =
    useState<string | null>(null);

  function scrollProjects(direction: number) {
    const strip = stripRef.current;

    if (!strip) return;

    const card = strip.querySelector(".project");

    if (!card) return;

    const gap = parseFloat(
      getComputedStyle(strip).columnGap
    ) || 0;

    const distance =
      card.getBoundingClientRect().width + gap;

    strip.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });
  }

  function updatePosition() {
    const strip = stripRef.current;

    if (!strip) return;

    const card = strip.querySelector(".project");

    if (!card) return;

    const gap = parseFloat(
      getComputedStyle(strip).columnGap
    ) || 0;

    const distance =
      card.getBoundingClientRect().width + gap;

    const index = Math.min(
      projects.length - 1,
      Math.round(strip.scrollLeft / distance)
    );

    setPosition(
      `${String(index + 1).padStart(2, "0")} / ${
        String(projects.length).padStart(2, "0")
      }`
    );
  }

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

        <p>
          Explore a demo or read how each project works.
        </p>
      </div>

      <div className="projects-viewport">
        <div
          ref={stripRef}
          className="project-strip"
          tabIndex={0}
          role="region"
          aria-label="Selected projects, scroll horizontally"
          onScroll={updatePosition}
        >
          {projects.map((project) => (
            <article
              className="project"
              key={project.id}
            >
              <button
                type="button"
                className={`sample ${project.id}`}
                aria-label={
                  `${project.name} — ${project.action}`
                }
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

        <div className="project-controls">
          <span
            className="project-position"
            aria-live="polite"
          >
            {position}
          </span>

          <div className="control-pair">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => scrollProjects(-1)}
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Next project"
              onClick={() => scrollProjects(1)}
            >
              ›
            </button>
          </div>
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