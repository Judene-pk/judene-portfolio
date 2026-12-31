import Header from "./components/Header";
import MatteBackground from "./components/MatteBackground";
import IntroScene from "./components/IntroScene";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectGallery from "./components/ProjectGallery";
import TechnicalToolkit from "./components/TechnicalToolkit";
import Education from "./components/Education";
import CodeExperiments from "./components/CodeExperiments";
import Connect from "./components/Connect";

import "./styles/responsive.css";
import "./styles/paper-transition.css";

export default function App() {
  return (
    <>
      <MatteBackground />
      <Header />

      <main id="main-content" tabIndex={-1}>
        <section id="home" aria-label="Introduction">
          <IntroScene />
        </section>

        <div id="journey" className="journey-anchor">
          <div className="journey-paper">
            <ExperienceTimeline />
          </div>
        </div>

        <ProjectGallery />
        <TechnicalToolkit />
        <Education />
        <CodeExperiments />
      </main>

      <Connect />
    </>
  );
}