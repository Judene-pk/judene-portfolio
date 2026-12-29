import Header from "./components/Header";
import IntroScene from "./components/IntroScene";
import "./styles/global.css";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1}>
<IntroScene />
        <section id="about" className="content-section">
          <h2>About me</h2>
          <p>My story and approach to technology.</p>
        </section>

        <section id="experience" className="content-section">
          <h2>Experience</h2>
          <p>My professional journey.</p>
        </section>

        <section id="projects" className="content-section">
          <h2>Selected projects</h2>
          <p>Exploring technology through meaningful projects.</p>
        </section>

        <section id="contact" className="content-section">
          <h2>Let's connect</h2>
          <p>Open to meaningful opportunities and collaboration.</p>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          &copy; {new Date().getFullYear()} Judene Brown.
        </p>
      </footer>
    </>
  );
}