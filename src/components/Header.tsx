export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home">
        JB.
      </a>

      <nav aria-label="Main navigation">
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}