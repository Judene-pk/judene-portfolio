import "../styles/education.css";

const subjects = [
  "Object-Oriented Programming",
  "Data Structures & Algorithms",
  "Database Management",
  "Full-Stack Development",
  "Mobile Application Development",
  "DevOps",
] as const;

export default function Education() {
  return (
    <section
      id="education"
      className="section education"
      aria-labelledby="education-heading"
    >
      <div className="education-kicker">
        <span>Judene Brown</span>
        <span>Academic Background</span>
      </div>

      <div className="education-heading">
        <h2 id="education-heading">
          Education<i>.</i>
        </h2>

        <p className="education-note">
          Learning beyond the classroom.
        </p>
      </div>

      <article className="education-entry">
        <div className="education-period">
          <span>Toronto, Canada</span>
          <span>Expected April 2027</span>
        </div>

        <div className="education-details">
          <h3>George Brown Polytechnic</h3>

          <h4>Computer Programming &amp; Analysis</h4>

          <p className="education-credential">
            Ontario College Advanced Diploma
          </p>

          <h5>Areas of study</h5>

          <ul className="education-subjects">
            {subjects.map((subject) => (
              <li key={subject}>
                {subject}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}