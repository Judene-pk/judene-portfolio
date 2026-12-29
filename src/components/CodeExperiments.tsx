import { useState } from "react";
import { experiments } from "../data/experiments";
import "../styles/experiments.css";

export default function CodeExperiments() {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggleExperiment(id: string) {
    setOpenId((currentId) =>
      currentId === id ? null : id
    );
  }

  return (
    <section
      id="experiments"
      className="section experiments"
      aria-labelledby="experiments-heading"
    >
      <div className="experiments-kicker">
        <span>Judene Brown</span>
        <span>The Learning Lab</span>
      </div>

      <div className="experiments-heading">
        <h2 id="experiments-heading">
          Code &amp; <i>Experiments.</i>
        </h2>

        <p className="experiments-note">
          Curiosity in practice.
        </p>
      </div>

      <div className="experiment-list">
        {experiments.map((experiment, index) => {
          const isOpen = openId === experiment.id;
          const panelId = `repositories-${experiment.id}`;

          return (
            <article
              className="experiment-entry"
              key={experiment.id}
            >
              <span
                className="experiment-number"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="experiment-content">
                <p className="experiment-category">
                  {experiment.category}
                </p>

                <h3>{experiment.title}</h3>

                <p className="experiment-description">
                  {experiment.description}
                </p>

                <ul className="experiment-technologies">
                  {experiment.technologies.map((technology) => (
                    <li key={technology}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="experiment-meta">
                <span className="experiment-status">
                  {experiment.status}
                </span>

                <button
                  type="button"
                  className="experiment-expand"
                  onClick={() =>
                    toggleExperiment(experiment.id)
                  }
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  aria-label={
                    `${isOpen ? "Hide" : "Show"} repositories for ${experiment.title}`
                  }
                >
                  <span aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <ul
                  id={panelId}
                  className="experiment-repositories"
                  hidden={!isOpen}
                >
                  {experiment.repositories.map((repository) => (
                    <li key={repository.url}>
                      <a
                        href={repository.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={
                          `${repository.label} on GitHub (opens in a new tab)`
                        }
                      >
                        {repository.label}
                        <span aria-hidden="true"> ↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      <a
        className="experiments-github"
        href="https://github.com/judene-13?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
      >
        Explore my coursework
        <span aria-hidden="true"> ↗</span>
      </a>
    </section>
  );
}