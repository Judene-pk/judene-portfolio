import Header from "./components/Header";
import MatteBackground from "./components/MatteBackground";
import IntroScene from "./components/IntroScene";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectGallery from "./components/ProjectGallery";
import TechnicalToolkit from "./components/TechnicalToolkit";
import Education from "./components/Education";
import CodeExperiments from "./components/CodeExperiments";

export default function App() {
  return (
    <>
      <MatteBackground />
      <Header />

      <main id="main-content" tabIndex={-1}>
        <section id="home" aria-label="Introduction">
          <IntroScene />
        </section>

        <ExperienceTimeline />

        <ProjectGallery />

        <TechnicalToolkit />

        <Education />

        <CodeExperiments />

        <section
          id="connect"
          aria-labelledby="connect-heading"
        >
          <h2 id="connect-heading">Let's Connect</h2>
        </section>
      </main>
    </>
  );
}