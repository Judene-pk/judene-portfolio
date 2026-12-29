import "../styles/intro.css";

export default function IntroScene() {
  return (
    <div className="intro">
      <div className="vignette" aria-hidden="true" />

      <div className="intro-frame" aria-hidden="true" />

      <div className="intro-info">
        <p className="hero-caption">
          Software Engineering
          <br />
          Toronto, Canada
        </p>

        <h1>
          Judene
          <br />
          <i>Brown.</i>
        </h1>

        <p className="hero-tagline">
          Beyond the code.
        </p>
      </div>

      <p className="intro-note">
        Final-year student
        <span>Programming &amp; Analysis</span>
      </p>

      <a className="scroll-cue" href="#journey">
        <span className="mouse-line" aria-hidden="true" />
        <span>Scroll to explore</span>
      </a>
    </div>
  );
}