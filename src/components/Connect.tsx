import "../styles/connect.css";

export default function Connect() {
  return (
    <footer
      id="connect"
      className="connect"
      aria-labelledby="connect-heading"
    >
      <div className="connect-content">
        <p className="connect-kicker">
          Beyond the code
        </p>

        <h2 id="connect-heading">
          Let's <em>Connect.</em>
        </h2>

        <p className="connect-description">
          Open to meaningful conversations, new opportunities,
          collaboration and learning from different perspectives.
        </p>

        <div className="connect-links">
          <a
            href="https://www.linkedin.com/in/judeneb"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://github.com/Judene-pk"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p className="connect-signature">
          Judene Brown
        </p>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Judene Brown.
        </p>

        <p>Designed & developed by Judene.</p>

        <a href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}