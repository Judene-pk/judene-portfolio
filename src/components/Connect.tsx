import "../styles/connect.css";

const socialLinks = [
  {
    label: "GitHub",
    username: "Judene-pk",
    url: "https://github.com/Judene-pk",
  },
  {
    label: "LinkedIn",
    username: "judeneb",
    url: "https://www.linkedin.com/in/judeneb",
  },
] as const;

export default function Connect() {
  return (
    <footer
      id="connect"
      className="connect"
      aria-labelledby="connect-heading"
    >
      <h2
        id="connect-heading"
        className="connect-heading"
      >
        <span>Let's make</span>
        <em>something.</em>
      </h2>

      <div className="connect-content">
        <p className="connect-description">
          If you'd like to connect, talk about
          technology or explore an opportunity,
          I'd love to hear from you.
        </p>

        <ul className="connect-links">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  `${link.label}: ${link.username} (opens in a new tab)`
                }
              >
                <span>{link.label}</span>

                <span className="connect-username">
                  {link.username}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}