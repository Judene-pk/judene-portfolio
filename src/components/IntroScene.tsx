import { useEffect, useRef } from "react";
import HeroCharacter from "./HeroCharacter";
import "../styles/intro.css";

export default function IntroScene() {
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const stage = intro?.closest<HTMLElement>("#home");

    if (!intro || !stage) return;

    const preference = window.matchMedia(
      "(min-width: 769px) and " +
        "(prefers-reduced-motion: no-preference)"
    );

    let frame: number | null = null;

    function updateTransition() {
      frame = null;

      if (!intro || !stage || !preference.matches) {
        return;
      }

      const distance =
        stage.offsetHeight - intro.offsetHeight;

      const travelled = Math.max(
        0,
        -stage.getBoundingClientRect().top
      );

      const reveal = Math.min(
        travelled,
        Math.max(0, distance)
      );

      intro.style.setProperty(
        "--hero-reveal",
        `${reveal}px`
      );
    }

    function scheduleUpdate() {
      if (frame === null) {
        frame = requestAnimationFrame(updateTransition);
      }
    }

    function configureTransition() {
      stage?.classList.toggle(
        "home-scroll-stage",
        preference.matches
      );

      if (!preference.matches) {
        intro?.style.removeProperty("--hero-reveal");
      }

      scheduleUpdate();
    }

    configureTransition();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", scheduleUpdate);

    preference.addEventListener(
      "change",
      configureTransition
    );

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", scheduleUpdate);

      window.removeEventListener("resize", scheduleUpdate);

      preference.removeEventListener(
        "change",
        configureTransition
      );

      stage.classList.remove("home-scroll-stage");
      intro.style.removeProperty("--hero-reveal");
    };
  }, []);

  return (
    <div ref={introRef} className="intro">
      <div className="intro-character" aria-hidden="true">
        <HeroCharacter />
      </div>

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