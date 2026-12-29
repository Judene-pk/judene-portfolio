import { experiments } from "../data/experiments";
import "../styles/experiments.css";

export default function CodeExperiments() {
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

      <p className="experiments-intro">
        Not everything begins with a finished product.
        This space documents my coursework, technical
        experiments and the ideas I explore while
        developing my understanding of technology.
      </p>

      <div className="experiment-list">
        {experiments.map((experiment, index) => (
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
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>

            <div className="experiment-meta">
              <span className="experiment-status">
                {experiment.status}
              </span>

              {experiment.url && (
                <a
                  href={experiment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    `View ${experiment.title} on GitHub (opens in a new tab)`
                  }
                >
                  View repository ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <a
        className="experiments-github"
        href="https://github.com/Judene-pk"
        target="_blank"
        rel="noopener noreferrer"
      >
        Explore my GitHub <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}