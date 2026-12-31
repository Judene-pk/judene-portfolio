import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import "../styles/character.css";

const CharacterCanvas = lazy(
  () => import("./three/CharacterCanvas")
);

interface CharacterErrorBoundaryProps {
  children: ReactNode;
  onFailure: () => void;
}

class CharacterErrorBoundary extends Component<
  CharacterErrorBoundaryProps,
  { failed: boolean }
> {
  state = {
    failed: false,
  };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed
      ? null
      : this.props.children;
  }
}

interface CharacterDisplayProps {
  modelUrl: string | null;
  posterSrc: string;
}

function CharacterDisplay({
  modelUrl,
  posterSrc,
}: CharacterDisplayProps) {
  const [status, setStatus] = useState<
    "loading" | "ready" | "failed"
  >("loading");

  const markReady = useCallback(() => {
    setStatus("ready");
  }, []);

  const markFailed = useCallback(() => {
    setStatus("failed");
  }, []);

  const isReady =
    modelUrl !== null && status === "ready";

  return (
    <div
      className="hero-character"
      aria-hidden="true"
    >
      <img
        className={`hero-character-poster ${
          isReady ? "is-hidden" : ""
        }`}
        src={posterSrc}
        alt=""
        decoding="async"
        fetchPriority="high"
      />

      {modelUrl && status !== "failed" && (
        <div
          className={`hero-character-stage ${
            isReady ? "is-ready" : ""
          }`}
        >
          <CharacterErrorBoundary onFailure={markFailed}>
            <Suspense fallback={null}>
              <CharacterCanvas
                modelUrl={modelUrl}
                onReady={markReady}
                onUnavailable={markFailed}
              />
            </Suspense>
          </CharacterErrorBoundary>
        </div>
      )}
    </div>
  );
}

interface HeroCharacterProps {
  posterSrc?: string;
}

export default function HeroCharacter({
  posterSrc = "/images/judene-poster.webp",
}: HeroCharacterProps) {
  const [modelUrl, setModelUrl] = useState<
    string | null
  >(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const mobile = window.matchMedia(
      "(max-width: 768px)"
    );

    let timer: number | undefined;

    function scheduleModel() {
      window.clearTimeout(timer);

      // Respect the user's motion preferences.
      if (reducedMotion.matches) {
        timer = window.setTimeout(() => {
          setModelUrl(null);
        }, 0);

        return;
      }

      // Start loading shortly after the component mounts,
      // without waiting for every page resource to finish.
      timer = window.setTimeout(() => {
        setModelUrl(
          mobile.matches
            ? "/models/judene-mobile.glb"
            : "/models/judene-desktop.glb"
        );
      }, 250);
    }

    scheduleModel();

    mobile.addEventListener(
      "change",
      scheduleModel
    );

    reducedMotion.addEventListener(
      "change",
      scheduleModel
    );

    return () => {
      window.clearTimeout(timer);

      mobile.removeEventListener(
        "change",
        scheduleModel
      );

      reducedMotion.removeEventListener(
        "change",
        scheduleModel
      );
    };
  }, []);

  return (
    <CharacterDisplay
      key={modelUrl ?? "poster-only"}
      modelUrl={modelUrl}
      posterSrc={posterSrc}
    />
  );
}