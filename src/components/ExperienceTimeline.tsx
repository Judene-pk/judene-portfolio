import { experiences } from "../data/experience";
import "../styles/experience.css";

export default function ExperienceTimeline() {
  return (
    <section
      id="journey"
      className="section experience"
      aria-labelledby="experience-heading"
    >
      <div className="section-heading">
        <h2 id="experience-heading">
          Experience<i>.</i>
        </h2>

        <p className="bio">
          I'm Judene, naturally curious about how the
          world works and what drives human behaviour.
          My interests span science, psychology, design
          and technology. Through software engineering,
          I explore how these different perspectives
          can come together to solve real-world problems
          and create meaningful digital experiences.
        </p>
      </div>

      <div className="timeline">
        {experiences.map((experience, index) => (
          <article
            key={experience.id}
            className={`milestone ${
              index % 2 === 0 ? "right" : "left"
            }`}
          >
            <div
              className="timeline-dot"
              aria-hidden="true"
            />

            <div
              className={`milestone-content ${
                experience.engagements ? "clients" : ""
              }`}
            >
              <span className="date">
                {experience.period}
              </span>

              <h3>
                {experience.role ?? experience.organization}
              </h3>

              {experience.role && (
                <p className="org">
                  {experience.organization}
                </p>
              )}

              {experience.description && (
                <p>{experience.description}</p>
              )}

              {experience.engagements?.map((engagement) => (
                <section
                  className="client-engagement"
                  key={engagement.name}
                >
                  <h4>{engagement.name}</h4>

                  <div className="date">
                    {engagement.period}
                  </div>

                  <div className="role">
                    {engagement.role}
                  </div>

                  <p>{engagement.description}</p>
                </section>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}