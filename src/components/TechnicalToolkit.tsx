import { skillGroups } from "../data/skills";
import "../styles/toolkit.css";

export default function TechnicalToolkit() {
  return (
    <section
      id="toolkit"
      className="section toolkit"
      aria-labelledby="toolkit-heading"
    >
      <div className="section-kicker">
        <span>Judene Brown</span>
        <span>Skills & Technologies</span>
      </div>

      <div className="toolkit-heading">
        <h2 id="toolkit-heading">
          My Technical <i>Toolkit.</i>
        </h2>

        <p className="toolkit-note">
          Always learning, always evolving.
        </p>
      </div>

      <p className="toolkit-description">
        A collection of languages, tools and
        methodologies I've worked with throughout
        my academic, professional and personal
        projects.
      </p>

      <div className="toolkit-groups">
        {skillGroups.map((group, index) => (
          <div className="toolkit-group" key={group.id}>
            <span
              className="toolkit-number"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3>{group.title}</h3>

            <ul className="skill-list">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}