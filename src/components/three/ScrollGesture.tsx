import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AnimationClip,
  AnimationMixer,
  MathUtils,
  Quaternion,
  QuaternionKeyframeTrack,
  type Object3D,
} from "three";

interface ScrollGestureProps {
  character: Object3D;
  animations: readonly AnimationClip[];
}

export default function ScrollGesture({
  character,
  animations,
}: ScrollGestureProps) {
  const invalidate = useThree(
    (state) => state.invalidate
  );

  const canvas = useThree(
    (state) => state.gl.domElement
  );

  const mixerRef = useRef<AnimationMixer | null>(null);

  const targetTime = useRef(0);
  const currentTime = useRef(0);
  const isVisible = useRef(true);

  // Preserve the corrected resting posture.
  const gesture = useMemo(() => {
    const motion = animations.find(
      (animation) => animation.name === "Motion"
    );

    if (!motion) return null;

    const tracks = motion.tracks.flatMap((track) => {
      if (!track.name.endsWith(".quaternion")) {
        return [];
      }

      const boneName = track.name.replace(
        /\.quaternion$/,
        ""
      );

      const isLeftArm = /Left(Arm|ForeArm|Hand)/.test(
        boneName
      );

      if (!isLeftArm) return [];

      const bone = character.getObjectByName(boneName);

      if (!bone) return [];

      const neutral = bone.quaternion.clone();

      const inverseStart = new Quaternion()
        .fromArray(track.values, 0)
        .invert();

      const values = new Float32Array(
        track.values.length
      );

      const rotation = new Quaternion();

      for (let i = 0; i < track.values.length; i += 4) {
        rotation
          .fromArray(track.values, i)
          .premultiply(inverseStart)
          .premultiply(neutral)
          .normalize()
          .toArray(values, i);
      }

      return [
        new QuaternionKeyframeTrack(
          track.name,
          track.times,
          values
        ),
      ];
    });

    if (!tracks.length) return null;

    return new AnimationClip(
      "ScrollGesture",
      motion.duration,
      tracks
    );
  }, [character, animations]);

  useEffect(() => {
    if (!gesture) return;

    const mixer = new AnimationMixer(character);
    const action = mixer.clipAction(gesture);

    action.play();

    mixerRef.current = mixer;
    targetTime.current = 0;
    currentTime.current = 0;

    const motionPreference = window.matchMedia(
      "(min-width: 769px) and " +
        "(prefers-reduced-motion: no-preference)"
    );

    function handleScroll() {
      const hero = canvas.closest<HTMLElement>(".intro");

      if (!hero) return;

      const rect = hero.getBoundingClientRect();

      isVisible.current =
        rect.bottom > 0 &&
        rect.top < window.innerHeight;

      if (!isVisible.current) return;

      if (!motionPreference.matches) {
        targetTime.current = 0;
        invalidate();
        return;
      }

      // Synchronize with the sticky homepage.
      const stage =
        hero.closest<HTMLElement>("#home") ?? hero;

      const stageRect = stage.getBoundingClientRect();

      const distance = stage.classList.contains(
        "home-scroll-stage"
      )
        ? stage.offsetHeight - hero.offsetHeight
        : rect.height * 0.65;

      const progress = MathUtils.clamp(
        -stageRect.top / Math.max(distance, 1),
        0,
        1
      );

      // Reach upward, then pull downward.
      const reach =
        progress < 0.55
          ? MathUtils.smoothstep(progress, 0, 0.55)
          : 1 - MathUtils.smoothstep(progress, 0.55, 1);

      targetTime.current = reach * 2.25;

      invalidate();
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    motionPreference.addEventListener(
      "change",
      handleScroll
    );

    return () => {
      window.removeEventListener("scroll", handleScroll);

      window.removeEventListener("resize", handleScroll);

      motionPreference.removeEventListener(
        "change",
        handleScroll
      );

      action.stop();

      mixer.uncacheRoot(character);

      mixerRef.current = null;
    };
  }, [character, gesture, canvas, invalidate]);

  // Smooth, demand-based animation.
  useFrame((_, delta) => {
    const mixer = mixerRef.current;

    if (!mixer || !isVisible.current) return;

    currentTime.current = MathUtils.damp(
      currentTime.current,
      targetTime.current,
      7,
      Math.min(delta, 0.1)
    );

    const difference = Math.abs(
      currentTime.current - targetTime.current
    );

    if (difference < 0.001) {
      currentTime.current = targetTime.current;
    }

    mixer.setTime(currentTime.current);

    if (difference > 0.001) {
      invalidate();
    }
  });

  return null;
}