import "../styles/education.css";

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
          The <i>Foundation.</i>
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

          <p className="education-description">
            My academic journey has introduced me to
            software development, database systems,
            application architecture and the principles
            behind building reliable digital solutions.
          </p>

          <h5>Areas of study</h5>

          <ul className="education-subjects">
            <li>Object-Oriented Programming</li>
            <li>Data Structures &amp; Algorithms</li>
            <li>Database Management</li>
            <li>Full-Stack Development</li>
            <li>Mobile Application Development</li>
            <li>Microservices Architecture</li>
            <li>DevOps</li>
            <li>Software Engineering</li>
          </ul>
        </div>
      </article>
    </section>
  );
}