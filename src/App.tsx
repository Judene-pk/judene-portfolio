import Header from "./components/Header";
import IntroScene from "./components/IntroScene";

export default function App() {
  return (
    <>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <section id="home" aria-label="Introduction">
          <IntroScene />
        </section>

        <section id="journey" aria-labelledby="journey-heading">
          <h2 id="journey-heading">My Journey</h2>
        </section>

        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">Selected Work</h2>
        </section>

        <section id="toolkit" aria-labelledby="toolkit-heading">
          <h2 id="toolkit-heading">My Technical Toolkit</h2>
        </section>

        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">The Foundation</h2>
        </section>

        <section id="experiments" aria-labelledby="experiments-heading">
          <h2 id="experiments-heading">Code &amp; Experiments</h2>
        </section>

        <section id="connect" aria-labelledby="connect-heading">
          <h2 id="connect-heading">Let's Connect</h2>
        </section>
      </main>
    </>
  );
}