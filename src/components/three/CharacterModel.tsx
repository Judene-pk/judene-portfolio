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

import ScrollGesture from "./ScrollGesture";

function bone(root: Object3D, name: string) {
  return (
    root.getObjectByName("mixamorig:" + name) ??
    root.getObjectByName("mixamorig" + name) ??
    root.getObjectByName(name)
  );
}

// Preserve the corrected resting posture.
function relaxShoulder(
  root: Object3D,
  side: "Left" | "Right"
) {
  const shoulder = bone(root, side + "Shoulder");
  const arm = bone(root, side + "Arm");

  if (!shoulder?.parent || !arm?.parent) return;

  const armWorld = arm.getWorldQuaternion(
    new Quaternion()
  );

  const inverse = shoulder.parent
    .getWorldQuaternion(new Quaternion())
    .invert();

  const down = new Vector3(0, -1, 0)
    .applyQuaternion(inverse);

  const axis = new Vector3(0, 0, 1)
    .applyQuaternion(inverse)
    .normalize();

  const angle = MathUtils.degToRad(
    side === "Left" ? -5 : 5
  );

  shoulder.position.addScaledVector(
    down,
    arm.position.length() * 0.12
  );

  shoulder.quaternion.premultiply(
    new Quaternion().setFromAxisAngle(axis, angle)
  );

  root.updateMatrixWorld(true);

  arm.quaternion.copy(
    arm.parent
      .getWorldQuaternion(new Quaternion())
      .invert()
      .multiply(armWorld)
  );

  root.updateMatrixWorld(true);
}

export default function CharacterModel({
  modelUrl,
}: {
  modelUrl: string;
}) {
  const { scene, animations } = useGLTF(
    modelUrl,
    false,
    true
  );

  const canvas = useThree(
    (state) => state.gl.domElement
  );

  const invalidate = useThree(
    (state) => state.invalidate
  );

  const motion = useRef({
    active: false,
    weight: 0,
    time: 0,
    x: 0,
    y: 0,
  });

  // Create an independent character instance.
  const pose = useMemo(() => {
    const character = clone(scene);

    character.updateMatrixWorld(true);

    relaxShoulder(character, "Left");
    relaxShoulder(character, "Right");

    const chest = bone(character, "Spine2");
    const neck = bone(character, "Neck");
    const head = bone(character, "Head");

    // Subtle upward and forward chest movement.
    const lift = new Vector3(
       0,
       modelUrl.includes("mobile") ? 0.024 : 0.018,
       0.006
      );

    // Compensate for chest movement so the
    // character's face stays relatively still.
    const counter = lift
      .clone()
     .multiplyScalar(-0.82);

    if (chest) {
      counter.applyQuaternion(
        chest.quaternion.clone().invert()
      );
    }

    return {
      character,
      chest,
      neck,
      head,
      lift,
      counter,

      restChest: chest?.position.clone(),
      restNeck: neck?.position.clone(),
      restHead: head?.quaternion.clone(),

      rotation: new Euler(0, 0, 0, "YXZ"),
      goal: new Quaternion(),
    };
 }, [scene, modelUrl]);

  useEffect(() => {
    const m = motion.current;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const mouse = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    // Approximately 15 FPS on mobile
    // and 24 FPS on desktop while resting.
    const interval = modelUrl.includes("mobile")
      ? 67
      : 42;

    let inView = false;
    let timer: number | undefined;

    function sync() {
      const active =
        inView &&
        !document.hidden &&
        !reduced.matches;

      // Fade breathing away before the page grip.
      const weight = active
        ? 1 - MathUtils.smoothstep(
            window.scrollY,
            0,
            60
          )
        : 0;

      if (
        active !== m.active ||
        weight !== m.weight
      ) {
        invalidate();
      }

      m.active = active;
      m.weight = weight;

      if (!active) {
        m.x = 0;
        m.y = 0;
      }

      // Only request breathing frames at rest.
      if (weight > 0 && pose.chest) {
        timer ??= window.setInterval(
          () => invalidate(),
          interval
        );
      } else if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    }

    function reset() {
      m.x = 0;
      m.y = 0;

      if (m.active) invalidate();
    }

    function follow(event: PointerEvent) {
      if (
        !m.active ||
        !mouse.matches ||
        event.pointerType !== "mouse"
      ) {
        return;
      }

      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      m.x = MathUtils.clamp(
        (2 * (event.clientX - rect.left)) /
          rect.width -
          1,
        -1,
        1
      );

      m.y = MathUtils.clamp(
        (2 * (event.clientY - rect.top)) /
          rect.height -
          1,
        -1,
        1
      );

      invalidate();
    }

    // Stop idle animation when the hero leaves view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      }
    );

    observer.observe(
      canvas.closest(".intro") ?? canvas
    );

    window.addEventListener("scroll", sync, {
      passive: true,
    });

    window.addEventListener(
      "pointermove",
      follow,
      { passive: true }
    );

    window.addEventListener("blur", reset);

    document.documentElement.addEventListener(
      "pointerleave",
      reset
    );

    document.addEventListener(
      "visibilitychange",
      sync
    );

    reduced.addEventListener("change", sync);
    mouse.addEventListener("change", reset);

    return () => {
      observer.disconnect();

      window.clearInterval(timer);

      window.removeEventListener("scroll", sync);

      window.removeEventListener(
        "pointermove",
        follow
      );

      window.removeEventListener("blur", reset);

      document.documentElement.removeEventListener(
        "pointerleave",
        reset
      );

      document.removeEventListener(
        "visibilitychange",
        sync
      );

      reduced.removeEventListener("change", sync);
      mouse.removeEventListener("change", reset);
    };
  }, [canvas, invalidate, modelUrl, pose]);

  useFrame((_, delta) => {
    const m = motion.current;

    // Five-second breathing cycle.
    if (m.weight > 0) {
      m.time = (
        m.time + Math.min(delta, 0.15)
      ) % 5;
    }

    // Two seconds inhaling.
    // Three seconds exhaling.
    const phase =
      m.time < 2
        ? m.time / 2
        : (5 - m.time) / 3;

    const amount =
      m.weight *
      (0.5 - 0.5 * Math.cos(Math.PI * phase));

    // Always calculate from the original pose
    // to prevent accumulating movement.
    if (pose.chest && pose.restChest) {
      pose.chest.position
        .copy(pose.restChest)
        .addScaledVector(pose.lift, amount);

      if (pose.neck && pose.restNeck) {
        pose.neck.position
          .copy(pose.restNeck)
          .addScaledVector(pose.counter, amount);
      }
    }

    // Smooth cursor tracking.
    if (!pose.head || !pose.restHead) return;

    pose.rotation.set(
      MathUtils.degToRad(m.y * 5),
      MathUtils.degToRad(m.x * 10),
      0
    );

    pose.goal
      .setFromEuler(pose.rotation)
      .premultiply(pose.restHead);

    const smoothing =
      1 - Math.exp(-6 * Math.min(delta, 0.1));

    pose.head.quaternion.slerp(
      pose.goal,
      smoothing
    );

    if (
      m.active &&
      pose.head.quaternion.angleTo(pose.goal) >
        0.001
    ) {
      invalidate();
    } else {
      pose.head.quaternion.copy(pose.goal);
    }
  }, -1);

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