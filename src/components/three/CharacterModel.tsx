import ScrollGesture from "./ScrollGesture";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { clone } from "three/addons/utils/SkeletonUtils.js";

import {
  Euler,
  MathUtils,
  Quaternion,
  Vector3,
  type Object3D,
} from "three";

interface CharacterModelProps {
  modelUrl: string;
}

function findBone(scene: Object3D, name: string) {
  return (
    scene.getObjectByName(`mixamorig:${name}`) ??
    scene.getObjectByName(`mixamorig${name}`) ??
    scene.getObjectByName(name)
  );
}

function relaxShoulder(
  scene: Object3D,
  side: "Left" | "Right"
) {
  const shoulder = findBone(scene, `${side}Shoulder`);
  const arm = findBone(scene, `${side}Arm`);

  if (!shoulder?.parent || !arm?.parent) return;

  const armRotation = arm.getWorldQuaternion(
    new Quaternion()
  );

  const parentRotation = shoulder.parent
    .getWorldQuaternion(new Quaternion())
    .invert();

  const drop = new Vector3(0, -1, 0)
    .applyQuaternion(parentRotation)
    .multiplyScalar(arm.position.length() * 0.12);

  shoulder.position.add(drop);

  const axis = new Vector3(0, 0, 1)
    .applyQuaternion(parentRotation)
    .normalize();

  const angle = side === "Left" ? -5 : 5;

  shoulder.quaternion.premultiply(
    new Quaternion().setFromAxisAngle(
      axis,
      MathUtils.degToRad(angle)
    )
  );

  scene.updateMatrixWorld(true);

  arm.quaternion.copy(
    arm.parent
      .getWorldQuaternion(new Quaternion())
      .invert()
      .multiply(armRotation)
  );

  scene.updateMatrixWorld(true);
}

export default function CharacterModel({
  modelUrl,
}: CharacterModelProps) {
  const { scene, animations } = useGLTF(
  modelUrl,
  false,
  true
);

  const invalidate = useThree(
    (state) => state.invalidate
  );

  const canvas = useThree(
    (state) => state.gl.domElement
  );

  const target = useRef({ x: 0, y: 0 });
  const isVisible = useRef(false);

  // Create an independent character and neutral pose.
  const pose = useMemo(() => {
    const character = clone(scene);

    character.updateMatrixWorld(true);

    relaxShoulder(character, "Left");
    relaxShoulder(character, "Right");

    const head = findBone(character, "Head");

    return {
      character,
      head,
      neutralHead: head?.quaternion.clone(),
      rotation: new Euler(0, 0, 0, "YXZ"),
      offset: new Quaternion(),
      goal: new Quaternion(),
    };
  }, [scene]);

  // Track pointer movement only on suitable devices.
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(hover: hover) and (pointer: fine) and " +
        "(prefers-reduced-motion: no-preference)"
    );

    function resetPosition() {
      target.current = { x: 0, y: 0 };
      invalidate();
    }

    function handlePointerMove(event: PointerEvent) {
      if (
        !motionPreference.matches ||
        !isVisible.current ||
        event.pointerType !== "mouse"
      ) {
        return;
      }

      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const centreX = rect.left + rect.width / 2;
      const centreY = rect.top + rect.height / 2;

      target.current = {
        x: MathUtils.clamp(
          (event.clientX - centreX) / (rect.width / 2),
          -1,
          1
        ),

        y: MathUtils.clamp(
          (event.clientY - centreY) / (rect.height / 2),
          -1,
          1
        ),
      };

      invalidate();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible.current = entry.isIntersecting;

        if (!entry.isIntersecting) {
          target.current = { x: 0, y: 0 };
        } else {
          invalidate();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(canvas.closest(".intro") ?? canvas);

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    document.documentElement.addEventListener(
      "pointerleave",
      resetPosition
    );

    window.addEventListener("blur", resetPosition);

    motionPreference.addEventListener(
      "change",
      resetPosition
    );

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.documentElement.removeEventListener(
        "pointerleave",
        resetPosition
      );

      window.removeEventListener("blur", resetPosition);

      motionPreference.removeEventListener(
        "change",
        resetPosition
      );
    };
  }, [canvas, invalidate]);

  // Smooth head movement using quaternion interpolation.
  useFrame((_, delta) => {
    if (
      !pose.head ||
      !pose.neutralHead ||
      !isVisible.current
    ) {
      return;
    }

    pose.rotation.set(
      MathUtils.degToRad(target.current.y * 5),
      MathUtils.degToRad(target.current.x * 10),
      0,
      "YXZ"
    );

    pose.offset.setFromEuler(pose.rotation);

    pose.goal
      .copy(pose.neutralHead)
      .multiply(pose.offset);

    const smoothing =
      1 - Math.exp(-6 * Math.min(delta, 0.1));

    pose.head.quaternion.slerp(
      pose.goal,
      smoothing
    );

    if (
      pose.head.quaternion.angleTo(pose.goal) > 0.001
    ) {
      invalidate();
    } else {
      pose.head.quaternion.copy(pose.goal);
    }
  });

  return (
  <>
    <primitive
      object={pose.character}
      dispose={null}
    />

    <ScrollGesture
      character={pose.character}
      animations={animations}
    />
  </>
);
}