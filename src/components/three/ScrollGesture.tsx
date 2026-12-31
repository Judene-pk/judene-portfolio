import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AnimationClip,
  AnimationMixer,
  MathUtils,
  Quaternion,
  QuaternionKeyframeTrack,
  Vector3,
  type Camera,
  type Object3D,
} from "three";

import {
  createPaperGripOcclusion,
  type PaperGripOcclusion,
  type GripPoint,
} from "./PaperGripOcclusion";

interface ScrollGestureProps {
  character: Object3D;
  animations: readonly AnimationClip[];
}

interface PaperController {
  mixer: AnimationMixer;
  stage: HTMLElement;
  hero: HTMLElement;
  anchor: HTMLElement;
  sheet: HTMLElement;
  active: boolean;
  occlusion: PaperGripOcclusion;
  wrists: { bone: Object3D; hold: Quaternion }[];
}

function findBone(character: Object3D, name: string) {
  return (
    character.getObjectByName(`mixamorig:${name}`) ??
    character.getObjectByName(`mixamorig${name}`) ??
    character.getObjectByName(name)
  );
}

function clearPaper(controller: PaperController) {
  controller.sheet.classList.remove("is-pulling");

  controller.sheet.style.removeProperty("--paper-offset");
  controller.sheet.style.removeProperty("--paper-cut-left");
  controller.sheet.style.removeProperty("--paper-cut-right");
  controller.sheet.style.removeProperty("--paper-clearance");

  controller.stage.classList.remove(
    "is-paper-active",
    "is-grip-occlusion"
  );

  controller.hero.style.removeProperty("--hero-cut-left");
  controller.hero.style.removeProperty("--hero-cut-right");

  controller.occlusion.clear();
}

function projectBone(
  bone: Object3D,
  camera: Camera,
  rect: DOMRect,
  point: Vector3
): GripPoint {
  bone.getWorldPosition(point);
  point.project(camera);

  return {
    x: rect.left + (point.x + 1) * rect.width * 0.5,
    y: rect.top + (1 - point.y) * rect.height * 0.5,
    depth: (point.z + 1) * 0.5,
  };
}

type MotionTrack = AnimationClip["tracks"][number];

function sampleRotation(
  track: MotionTrack,
  time: number
) {
  const { times, values } = track;

  const last = times.length - 1;

  if (time <= times[0]) {
    return new Quaternion().fromArray(values, 0);
  }

  if (time >= times[last]) {
    return new Quaternion().fromArray(
      values,
      last * 4
    );
  }

  let index = 0;

  while (
    index < last - 1 &&
    times[index + 1] < time
  ) {
    index++;
  }

  const duration = times[index + 1] - times[index];

  const alpha = MathUtils.clamp(
    (time - times[index]) /
      Math.max(duration, 0.00001),
    0,
    1
  );

  return new Quaternion()
    .fromArray(values, index * 4)
    .slerp(
      new Quaternion().fromArray(
        values,
        (index + 1) * 4
      ),
      alpha
    );
}

function retargetRotation(
  track: MotionTrack,
  neutral: Quaternion,
  time: number
) {
  const inverseStart = new Quaternion()
    .fromArray(track.values, 0)
    .invert();

  return neutral
    .clone()
    .multiply(inverseStart)
    .multiply(sampleRotation(track, time))
    .normalize();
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

  const camera = useThree(
    (state) => state.camera
  );

  const controllerRef = useRef<PaperController | null>(
    null
  );

  const targetProgress = useRef(0);
  const lastAppliedProgress = useRef(-1);

  const prepared = useMemo(() => {
    const motion = animations.find(
      (animation) => animation.name === "Motion"
    );

    const leftGrip =
      findBone(character, "LeftHandMiddle2") ??
      findBone(character, "LeftHand");

    const rightGrip =
      findBone(character, "RightHandMiddle2") ??
      findBone(character, "RightHand");

    const gripBones: {
      bone: Object3D;
      neutral: Quaternion;
      curl: Quaternion;
      angle: number;
    }[] = [];

    // Prepare all four fingers on both hands.
    character.traverse((bone) => {
      const match = bone.name.match(
        /Hand(Index|Middle|Ring|Pinky)([123])$/
      );

      if (!match) return;

      const joint = Number(match[2]);

      const degrees =
        joint === 1 ? 24 :
        joint === 2 ? 40 : 22;

      gripBones.push({
        bone,
        neutral: bone.quaternion.clone(),
        curl: new Quaternion(),
        angle: MathUtils.degToRad(degrees),
      });
    });

    if (!motion) {
      return {
        gesture: null,
        leftGrip,
        rightGrip,
        gripBones,
      };
    }

    const tracks: QuaternionKeyframeTrack[] = [];

    const motionTracks = motion.tracks;

    function getRotationTrack(bone: Object3D) {
      return motionTracks.find(
        (track) =>
          track.name === `${bone.name}.quaternion`
      );
    }

    // Prepare both arms while protecting shoulder posture.
    for (const side of ["Left", "Right"] as const) {
      const shoulder = findBone(
        character,
        `${side}Shoulder`
      );

      const upperArm = findBone(
        character,
        `${side}Arm`
      );

      if (!shoulder || !upperArm) continue;

      const shoulderTrack = getRotationTrack(shoulder);
      const armTrack = getRotationTrack(upperArm);

      if (shoulderTrack && armTrack) {
        const neutralShoulder =
          shoulder.quaternion.clone();

        const neutralArm =
          upperArm.quaternion.clone();

        const times = Array.from(
          new Set([
            ...shoulderTrack.times,
            ...armTrack.times,
          ])
        ).sort((a, b) => a - b);

        const shoulderValues = new Float32Array(
          times.length * 4
        );

        const armValues = new Float32Array(
          times.length * 4
        );

        const maxShoulderRotation =
          MathUtils.degToRad(7);

        times.forEach((time, index) => {
          const originalShoulder = retargetRotation(
            shoulderTrack,
            neutralShoulder,
            time
          );

          const originalArm = retargetRotation(
            armTrack,
            neutralArm,
            time
          );

          const angle = neutralShoulder.angleTo(
            originalShoulder
          );

          const amount = Math.min(
            1,
            maxShoulderRotation /
              Math.max(angle, 0.00001)
          );

          // Keep the shoulders from sinking.
          const stableShoulder = neutralShoulder
            .clone()
            .slerp(originalShoulder, amount)
            .normalize();

          // Transfer the remaining movement into the arm.
          const compensatedArm = stableShoulder
            .clone()
            .invert()
            .multiply(originalShoulder)
            .multiply(originalArm)
            .normalize();

          stableShoulder.toArray(
            shoulderValues,
            index * 4
          );

          compensatedArm.toArray(
            armValues,
            index * 4
          );
        });

        tracks.push(
          new QuaternionKeyframeTrack(
            shoulderTrack.name,
            times,
            shoulderValues
          ),

          new QuaternionKeyframeTrack(
            armTrack.name,
            times,
            armValues
          )
        );
      }

      // Preserve natural elbow and wrist movements.
      for (const suffix of ["ForeArm", "Hand"]) {
        const bone = findBone(
          character,
          `${side}${suffix}`
        );

        if (!bone) continue;

        const track = getRotationTrack(bone);

        if (!track) continue;

        const neutral = bone.quaternion.clone();

        const values = new Float32Array(
          track.times.length * 4
        );

        track.times.forEach((time, index) => {
          retargetRotation(
            track,
            neutral,
            time
          ).toArray(values, index * 4);
        });

        tracks.push(
          new QuaternionKeyframeTrack(
            track.name,
            track.times,
            values
          )
        );
      }
    }

    return {
      gesture: tracks.length
        ? new AnimationClip(
            "PaperLift",
            motion.duration,
            tracks
          )
        : null,

      leftGrip,
      rightGrip,
      gripBones,
    };
  }, [character, animations]);

  const vectors = useMemo(
    () => ({
      left: new Vector3(),
      right: new Vector3(),
      curlAxis: new Vector3(1, 0, 0),
      wrist: new Quaternion(),
      parentInverse: new Quaternion(),
    }),
    []
  );

  useEffect(() => {
    const hero = canvas.closest<HTMLElement>(".intro");

    const stage = hero?.closest<HTMLElement>("#home");

    const anchor = document.getElementById("journey");

    const sheet = anchor?.querySelector<HTMLElement>(
      ".journey-paper"
    );

    if (
      !hero ||
      !stage ||
      !anchor ||
      !sheet ||
      !prepared.gesture ||
      !prepared.leftGrip ||
      !prepared.rightGrip
    ) {
      return;
    }

    const mixer = new AnimationMixer(character);

    const action = mixer.clipAction(prepared.gesture);

    action.play();

    // Capture a genuine grip orientation from the supplied clip, then keep
    // the wrist aligned to the sheet while the arms lift.
    mixer.setTime(1.8);
    character.updateMatrixWorld(true);
    const wrists = (["Left", "Right"] as const).flatMap((side) => {
      const bone = findBone(character, `${side}Hand`);
      return bone?.parent
        ? [{ bone, hold: bone.getWorldQuaternion(new Quaternion()) }]
        : [];
    });
    mixer.setTime(0);
    character.updateMatrixWorld(true);

    const controller: PaperController = {
      mixer,
      stage,
      hero,
      anchor,
      sheet,
      active: false,
      occlusion: createPaperGripOcclusion(character),
      wrists,
    };

    controllerRef.current = controller;

    targetProgress.current = 0;
    lastAppliedProgress.current = -1;

    const preference = window.matchMedia(
      "(min-width: 901px) and (min-height: 640px) and " +
        "(prefers-reduced-motion: no-preference)"
    );

    function updateScroll(event?: Event) {
      if (!stage || !hero) return;

      const enabled = preference.matches;

      stage.classList.toggle(
        "home-scroll-stage",
        enabled
      );

      const distance = Math.max(
        1,
        stage.offsetHeight - hero.offsetHeight
      );

      const travelled =
        -stage.getBoundingClientRect().top;

      const progress = enabled
        ? MathUtils.clamp(
            travelled / distance,
            0,
            1
          )
        : 0;

      const changed = targetProgress.current !== progress;
      targetProgress.current = progress;
      stage.classList.toggle("is-paper-complete", enabled && progress >= 1);

      const wasActive = controller.active;
      controller.active =
        enabled &&
        travelled > 0 &&
        travelled < distance;

      if (wasActive && !controller.active) {
        clearPaper(controller);
      }

      if (changed || controller.active || !event || event.type !== "scroll") {
        invalidate();
      }
    }

    updateScroll();

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateScroll);

    preference.addEventListener(
      "change",
      updateScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        updateScroll
      );

      window.removeEventListener(
        "resize",
        updateScroll
      );

      preference.removeEventListener(
        "change",
        updateScroll
      );

      clearPaper(controller);

      stage.classList.remove("home-scroll-stage", "is-paper-complete");

      action.stop();

      mixer.uncacheRoot(character);

      controller.occlusion.dispose();

      for (const finger of prepared.gripBones) {
        finger.bone.quaternion.copy(finger.neutral);
      }

      controllerRef.current = null;
    };
  }, [character, prepared, canvas, invalidate]);

  useFrame(() => {
    const controller = controllerRef.current;

    if (
      !controller ||
      !prepared.leftGrip ||
      !prepared.rightGrip
    ) {
      return;
    }

    // One scroll position controls both the animation and the sheet.
    // Do not lag the page behind quick wheel, keyboard or scrollbar input.
    const progress = targetProgress.current;

    // Use the portion of the provided clip in which the hands rise.
    // The final 12% releases the sheet and hands off to normal scrolling.
    const lift = MathUtils.smoothstep(progress, 0, 0.88);
    const animationTime = lift * 3.35;
    const grip =
      MathUtils.smoothstep(progress, 0.15, 0.32) *
      (1 - MathUtils.smoothstep(progress, 0.88, 0.98));

    if (
      Math.abs(
        progress - lastAppliedProgress.current
      ) > 0.00001
    ) {
      controller.mixer.setTime(animationTime);
      character.updateMatrixWorld(true);

      const wristHold = MathUtils.smoothstep(progress, 0.22, 0.39) *
        (1 - MathUtils.smoothstep(progress, 0.8, 0.95));

      for (const { bone, hold } of controller.wrists) {
        if (!bone.parent) continue;
        bone.getWorldQuaternion(vectors.wrist).slerp(hold, wristHold);
        bone.parent.getWorldQuaternion(vectors.parentInverse).invert();
        bone.quaternion.copy(vectors.parentInverse.multiply(vectors.wrist));
      }

      // Curl the fingers over the edge.
      for (const finger of prepared.gripBones) {
        finger.curl.setFromAxisAngle(
          vectors.curlAxis,
          finger.angle * grip
        );

        finger.bone.quaternion
          .copy(finger.neutral)
          .multiply(finger.curl);
      }

      character.updateMatrixWorld(true);

      lastAppliedProgress.current = progress;
    }

    if (!controller.active) return;

    const canvasRect = canvas.getBoundingClientRect();

    const anchorRect =
      controller.anchor.getBoundingClientRect();

    const heroRect =
      controller.hero.getBoundingClientRect();

    if (!canvasRect.width || !canvasRect.height) {
      return;
    }

    camera.updateMatrixWorld(true);

    // Track both hands on the screen.
    const left = projectBone(
      prepared.leftGrip,
      camera,
      canvasRect,
      vectors.left
    );

    const right = projectBone(
      prepared.rightGrip,
      camera,
      canvasRect,
      vectors.right
    );

    const handBounds = (side: "Left" | "Right", centre: GripPoint) => {
      let minX = centre.x;
      let maxX = centre.x;
      let minY = centre.y;
      let maxY = centre.y;
      let span = 0;
      for (const finger of ["Index", "Middle", "Ring", "Pinky", "Thumb"]) {
        for (const joint of [1, 2, 3]) {
          const bone = findBone(character, `${side}Hand${finger}${joint}`);
          if (!bone) continue;
          const point = projectBone(bone, camera, canvasRect, vectors.left);
          minX = Math.min(minX, point.x);
          maxX = Math.max(maxX, point.x);
          minY = Math.min(minY, point.y);
          maxY = Math.max(maxY, point.y);
          span = Math.max(span, Math.hypot(point.x - centre.x, point.y - centre.y));
        }
      }
      // Pad beyond joint centres to encompass the complete skin surface
      // and fingertip extensions; reject other geometry far from the grip.
      const pad = Math.max(10, span * 0.55);
      return { minX: minX - pad, maxX: maxX + pad, minY: minY - pad, maxY: maxY + pad };
    };
    const leftBounds = handBounds("Left", left);
    const rightBounds = handBounds("Right", right);

    const midpointX = (left.x + right.x) / 2;
    const midpointY = (left.y + right.y) / 2;

    const horizontalDistance = right.x - left.x;

    const slope =
      Math.abs(horizontalDistance) > 1
        ? MathUtils.clamp(
            (right.y - left.y) /
              horizontalDistance,
            -0.07,
            0.07
          )
        : 0;

    const pageCentreX =
      anchorRect.left + anchorRect.width / 2;

    const gripEdge =
      midpointY + slope * (pageCentreX - midpointX) + 4;

    const attach = MathUtils.smoothstep(
      progress,
      0.12,
      0.34
    );

    const release = MathUtils.smoothstep(
      progress,
      0.8,
      1
    );

    const bottom = Math.max(
      window.innerHeight,
      heroRect.bottom
    );

    const attachedEdge = MathUtils.lerp(
      bottom,
      Math.min(bottom, gripEdge),
      attach
    );

    const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
    const centreEdge = Math.max(headerBottom, MathUtils.lerp(
      attachedEdge,
      headerBottom,
      release
    ));

    const rawTilt = slope * anchorRect.width * 0.5 * attach * (1 - release);
    const tilt = Math.sign(rawTilt) * Math.min(
      Math.abs(rawTilt),
      Math.max(0, centreEdge - headerBottom)
    );

    const leftEdge = centreEdge - tilt;

    const rightEdge = centreEdge + tilt;

    const pageTop = Math.min(
      leftEdge,
      rightEdge
    );

    const offset = pageTop - anchorRect.top;

    controller.stage.classList.add(
      "is-paper-active"
    );

    // Allow the 3D fingers to overlap the paper.
    if (controller.occlusion.supported) {
      const edgeSlope =
        (rightEdge - leftEdge) /
        Math.max(anchorRect.width, 1);

      const heroLeft = MathUtils.clamp(
        leftEdge +
          edgeSlope *
            (heroRect.left - anchorRect.left) -
          heroRect.top,
        0,
        heroRect.height
      );

      const heroRight = MathUtils.clamp(
        leftEdge +
          edgeSlope *
            (heroRect.right - anchorRect.left) -
          heroRect.top,
        0,
        heroRect.height
      );

      controller.hero.style.setProperty(
        "--hero-cut-left",
        `${heroLeft}px`
      );

      controller.hero.style.setProperty(
        "--hero-cut-right",
        `${heroRight}px`
      );

      controller.occlusion.update(
        canvas,
        canvasRect,
        anchorRect.left,
        leftEdge,
        edgeSlope,
        left,
        right,
        leftBounds,
        rightBounds,
        attach > 0.85 && release < 0.12 && centreEdge > headerBottom + 12
      );

      controller.stage.classList.add(
        "is-grip-occlusion"
      );
    }

    controller.sheet.classList.add("is-pulling");

    controller.sheet.style.setProperty(
      "--paper-offset",
      `${offset}px`
    );

    controller.sheet.style.setProperty(
      "--paper-cut-left",
      `${leftEdge - pageTop}px`
    );

    controller.sheet.style.setProperty(
      "--paper-cut-right",
      `${rightEdge - pageTop}px`
    );
    controller.sheet.style.setProperty(
      "--paper-clearance",
      `${Math.max(0, Math.abs(rightEdge - leftEdge) - 28)}px`
    );


  });

  return null;
}