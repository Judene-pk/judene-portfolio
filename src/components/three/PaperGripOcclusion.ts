import { SkinnedMesh, Vector4, type Material, type Object3D } from "three";

export interface GripPoint {
  x: number;
  y: number;
  /** Window-space depth, in the same range as gl_FragCoord.z. */
  depth: number;
}

interface HandBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

interface GripUniforms {
  active: { value: number };
  mapping: { value: Vector4 };
  edge: { value: Vector4 };
  plane: { value: Vector4 };
  leftBounds: { value: Vector4 };
  rightBounds: { value: Vector4 };
}

function makeGripMaterial(material: Material, uniforms: GripUniforms) {
  const copy = material.clone();

  // A virtual paper plane occludes the character below the HTML paper edge.
  // Keep complete skin geometry: depth, not bone weights, decides which
  // surfaces are in front of the paper.
  copy.onBeforeCompile = (shader) => {
    shader.uniforms.uGripActive = uniforms.active;
    shader.uniforms.uGripMapping = uniforms.mapping;
    shader.uniforms.uGripEdge = uniforms.edge;
    shader.uniforms.uGripPlane = uniforms.plane;
    shader.uniforms.uLeftHandBounds = uniforms.leftBounds;
    shader.uniforms.uRightHandBounds = uniforms.rightBounds;

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uGripActive;
        uniform vec4 uGripMapping;
        uniform vec4 uGripEdge;
        uniform vec4 uGripPlane;
        uniform vec4 uLeftHandBounds;
        uniform vec4 uRightHandBounds;`
      )
      .replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
        if (uGripActive > 0.5) {
          float x = uGripMapping.x + gl_FragCoord.x * uGripMapping.z;
          float y = uGripMapping.y - gl_FragCoord.y * uGripMapping.w;
          float edgeY = uGripEdge.y + (x - uGripEdge.x) * uGripEdge.z;

          if (y > edgeY) {
            float span = uGripPlane.z - uGripPlane.x;
            float t = abs(span) > 1.0
              ? clamp((x - uGripPlane.x) / span, 0.0, 1.0)
              : 0.5;
            float paperDepth = mix(uGripPlane.y, uGripPlane.w, t);

            // During approach/release the page covers the entire model.
            // During the hold, real foreground surfaces occlude the paper.
            bool inLeft =
              x >= uLeftHandBounds.x && x <= uLeftHandBounds.y &&
              y >= uLeftHandBounds.z && y <= uLeftHandBounds.w;
            bool inRight =
              x >= uRightHandBounds.x && x <= uRightHandBounds.y &&
              y >= uRightHandBounds.z && y <= uRightHandBounds.w;

            if (uGripEdge.w < 0.5 || (!inLeft && !inRight) ||
                gl_FragCoord.z >= paperDepth) {
              discard;
            }
          }
        }`
      );
  };

  copy.customProgramCacheKey = () => "paper-grip-depth-v3";
  copy.needsUpdate = true;
  return copy;
}

export function createPaperGripOcclusion(character: Object3D) {
  const uniforms: GripUniforms = {
    active: { value: 0 },
    mapping: { value: new Vector4() },
    edge: { value: new Vector4() },
    plane: { value: new Vector4() },
    leftBounds: { value: new Vector4() },
    rightBounds: { value: new Vector4() },
  };
  const restore: (() => void)[] = [];

  character.traverse((object) => {
    if (!(object instanceof SkinnedMesh)) return;

    const original = object.material;
    const copies = Array.isArray(original)
      ? original.map((material) => makeGripMaterial(material, uniforms))
      : [makeGripMaterial(original, uniforms)];

    object.material = Array.isArray(original) ? copies : copies[0];

    restore.push(() => {
      object.material = original;
      copies.forEach((material) => material.dispose());
    });
  });

  return {
    supported: restore.length > 0,

    update(
      canvas: HTMLCanvasElement,
      rect: DOMRect,
      edgeX: number,
      edgeY: number,
      slope: number,
      left: GripPoint,
      right: GripPoint,
      leftBounds: HandBounds,
      rightBounds: HandBounds,
      holding: boolean
    ) {
      if (!restore.length || !canvas.width || !canvas.height) {
        uniforms.active.value = 0;
        return;
      }

      uniforms.mapping.value.set(
        rect.left,
        rect.bottom,
        rect.width / canvas.width,
        rect.height / canvas.height
      );

      uniforms.edge.value.set(edgeX, edgeY, slope, holding ? 1 : 0);
      uniforms.plane.value.set(left.x, left.depth, right.x, right.depth);
      uniforms.leftBounds.value.set(leftBounds.minX, leftBounds.maxX, leftBounds.minY, leftBounds.maxY);
      uniforms.rightBounds.value.set(rightBounds.minX, rightBounds.maxX, rightBounds.minY, rightBounds.maxY);
      uniforms.active.value = 1;
    },

    clear() {
      uniforms.active.value = 0;
    },

    dispose() {
      uniforms.active.value = 0;
      restore.forEach((callback) => callback());
    },
  };
}

export type PaperGripOcclusion = ReturnType<typeof createPaperGripOcclusion>;
