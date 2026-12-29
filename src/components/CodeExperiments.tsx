import { useState } from "react";
import { experiments } from "../data/experiments";
import "../styles/experiments.css";

export default function CodeExperiments() {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggleRepositories(id: string) {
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
      <div className="experiments-heading">
        <h2 id="experiments-heading">
          Code &amp; <i>Experiments.</i>
        </h2>

      </div>
      <div className="coursework-list">
        {experiments.map((experiment) => {
          const primaryRepository =
            experiment.repositories[0];

          const additionalRepositories =
            experiment.repositories.slice(1);

          const isOpen = openId === experiment.id;

          const panelId = `additional-${experiment.id}`;

          return (
            <article
              className="coursework-entry"
              key={experiment.id}
            >
              <p className="coursework-category">
                {experiment.category}
              </p>

              <div className="coursework-content">
                <h3 className="coursework-title">
                  {primaryRepository ? (
                    <a
                      href={primaryRepository.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        `View ${experiment.title} on GitHub (opens in a new tab)`
                      }
                    >
                      {experiment.title}
                    </a>
                  ) : (
                    experiment.title
                  )}
                </h3>

                <p className="coursework-description">
                  {experiment.description}
                </p>

                <ul
                  className="coursework-technologies"
                  aria-label="Technologies"
                >
                  {experiment.technologies.map(
                    (technology) => (
                      <li key={technology}>
                        {technology}
                      </li>
                    )
                  )}
                </ul>

                {additionalRepositories.length > 0 && (
                  <>
                    <button
                      type="button"
                      className="coursework-expand"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        toggleRepositories(experiment.id)
                      }
                    >
                      <span aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>

                      {isOpen
                        ? "Hide additional repositories"
                        : "Additional repositories"}
                    </button>

                    <ul
                      id={panelId}
                      className="coursework-repositories"
                      hidden={!isOpen}
                    >
                      {additionalRepositories.map(
                        (repository) => (
                          <li key={repository.url}>
                            <a
                              href={repository.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={
                                `${repository.label} (opens in a new tab)`
                              }
                            >
                              {repository.label}
                            </a>
                          </li>
                        )
                      )}
                    </ul>
                  </>
                )}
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
        Explore all coursework on GitHub
      </a>
    </section>
  );
}