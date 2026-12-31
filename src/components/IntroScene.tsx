import HeroCharacter from "./HeroCharacter";
import "../styles/intro.css";
import "../styles/paper-grip.css";

export default function IntroScene() {
  return (
    <div className="intro">
      <div className="intro-character" aria-hidden="true">
        <HeroCharacter />
      </div>

      <div className="intro-foreground">
        <div className="vignette" aria-hidden="true" />

        <div className="intro-frame" aria-hidden="true" />

        <div className="intro-info">
          <p className="hero-caption">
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
    </div>
  );
}