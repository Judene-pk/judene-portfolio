import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";

import {
  Html,
  OrbitControls,
  useAnimations,
  useGLTF,
} from "@react-three/drei";

interface CharacterProps {
  modelUrl: string;
  animation: string;
}

function Character({ modelUrl, animation }: CharacterProps) {
  const { scene, animations } = useGLTF(modelUrl, false, true);

  const { actions } = useAnimations(animations, scene);

  useEffect(() => {
    if (animation === "Still") return;

    const action = actions[animation];

    action?.reset().play();

    return () => {
      action?.stop();
    };
  }, [actions, animation]);

  return <primitive object={scene} />;
}

export default function ModelPreview() {
  const [quality, setQuality] = useState("desktop");
  const [animation, setAnimation] = useState("Still");

  const modelUrl = `/models/judene-${quality}.glb`;

  return (
    <main
      style={{
        minHeight: "100svh",
        background: "#17243a",
        color: "#ffffff",
        fontFamily: "Arial, sans-serif",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      <h1>Character preview</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          marginBottom: "24px",
        }}
      >
        <label>
          Model quality{" "}
          <select
            value={quality}
            onChange={(event) => setQuality(event.target.value)}
          >
            <option value="desktop">Desktop</option>
            <option value="mobile">Mobile</option>
          </select>
        </label>

        <label>
          Animation{" "}
          <select
            value={animation}
            onChange={(event) => setAnimation(event.target.value)}
          >
            <option value="Still">Still</option>
            <option value="Motion">Motion</option>
            <option value="Walking">Walking</option>
            <option value="Running">Running</option>
          </select>
        </label>
      </div>

      <div
        style={{
          width: "100%",
          height: "70vh",
          background: "#eae7e3",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <Canvas
          camera={{
            position: [0, 0, 3.5],
            fov: 40,
          }}
          dpr={quality === "mobile" ? 1 : [1, 1.5]}
          frameloop={animation === "Still" ? "demand" : "always"}
          fallback={
            <p>3D rendering is not supported on this device.</p>
          }
        >
          <ambientLight intensity={1.1} />

          <directionalLight
            position={[3, 4, 5]}
            intensity={2}
          />

          <directionalLight
            position={[-3, 2, 2]}
            intensity={0.8}
          />

          <Suspense
            fallback={
              <Html center>
                <p>Loading character...</p>
              </Html>
            }
          >
            <Character
              key={modelUrl}
              modelUrl={modelUrl}
              animation={animation}
            />
          </Suspense>

          <OrbitControls
            makeDefault
            enablePan={false}
            minDistance={1.5}
            maxDistance={7}
          />
        </Canvas>
      </div>
    </main>
  );
}
