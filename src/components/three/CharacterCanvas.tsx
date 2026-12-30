import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bounds } from "@react-three/drei";
import CharacterModel from "./CharacterModel";

interface CharacterCanvasProps {
  modelUrl: string;
  onReady?: () => void;
  onUnavailable?: () => void;
}

function RenderStatus({
  onReady,
}: {
  onReady?: () => void;
}) {
  const signalled = useRef(false);
  const frameRef = useRef<number | null>(null);

  useFrame(() => {
    if (!onReady || signalled.current) return;

    signalled.current = true;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      onReady();
    });
  });

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      signalled.current = false;
    };
  }, []);

  return null;
}

function ContextGuard({
  onUnavailable,
}: {
  onUnavailable?: () => void;
}) {
  const canvas = useThree(
    (state) => state.gl.domElement
  );

  useEffect(() => {
    function handleContextLoss() {
      onUnavailable?.();
    }

    canvas.addEventListener(
      "webglcontextlost",
      handleContextLoss
    );

    return () => {
      canvas.removeEventListener(
        "webglcontextlost",
        handleContextLoss
      );
    };
  }, [canvas, onUnavailable]);

  return null;
}

export default function CharacterCanvas({
  modelUrl,
  onReady,
  onUnavailable,
}: CharacterCanvasProps) {
  const isMobile = modelUrl.includes("mobile");

  return (
    <Canvas
      orthographic
      camera={{
        position: [0, 0, 5],
        zoom: 100,
        near: 0.1,
        far: 100,
      }}
      dpr={isMobile ? 1 : [1.5, 2]}
      frameloop="demand"
      gl={{
        alpha: true,
        antialias: !isMobile,
      }}
    >
      <hemisphereLight
        color="#fff5ed"
        groundColor="#49405c"
        intensity={0.9}
      />

      <ambientLight intensity={0.3} />

      <directionalLight
        position={[4, 5, 6]}
        intensity={1.6}
        color="#fff4e8"
      />

      <directionalLight
        position={[-4, 1, 4]}
        intensity={0.65}
        color="#edf0ff"
      />

      <directionalLight
        position={[0, 3, -4]}
        intensity={0.8}
        color="#ffd2b8"
      />

      <ContextGuard onUnavailable={onUnavailable} />

      <Suspense fallback={null}>
        <Bounds fit clip observe margin={1.05}>
          <CharacterModel modelUrl={modelUrl} />
        </Bounds>

        <RenderStatus onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}