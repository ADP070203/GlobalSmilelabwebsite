/**
 * The live hero: the same scene the sequence was rendered from, in real time,
 * for the idle light drift (DESIGN.md section 6). Loaded with a dynamic
 * import after the page is interactive, on desktop-class devices only, so
 * three.js is never in the first load.
 */
import { Scene, WebGLRenderer } from "three";
import {
  STRIP,
  applyCrownPose,
  applyStudioEnvironment,
  configureCrownRenderer,
  createCrownCamera,
  createCrownRig,
  createStudioEnvironment,
} from "@/three/crown";

export interface HeroScene {
  /** Match the canvas to its box. */
  resize: (cssWidth: number, cssHeight: number, pixelRatio: number) => void;
  /** Render the finished crown with the light turned by `drift` radians. */
  render: (drift: number) => void;
  dispose: () => void;
}

export function createHeroScene(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  onLost: () => void,
): HeroScene | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true, premultipliedAlpha: true });
  } catch {
    return null;
  }
  configureCrownRenderer(renderer);

  const scene = new Scene();
  // Only the finished crown: the scan, the block and the model exist in the frames alone.
  const rig = createCrownRig({ quality: "realtime", scope: "hero" });
  scene.add(rig.object);
  const studio = createStudioEnvironment(renderer);
  applyStudioEnvironment(scene, studio.texture);
  const camera = createCrownCamera(1);
  // Story progress 0 with the desktop framing: exactly the pose of desktop frame 0.
  applyCrownPose(rig, camera, 0, STRIP.desktop);

  const lost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);

  return {
    resize: (cssWidth, cssHeight, pixelRatio) => {
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(cssWidth, cssHeight, false);
      camera.aspect = cssWidth / Math.max(1, cssHeight);
      camera.updateProjectionMatrix();
    },
    render: (drift) => {
      rig.setLightDrift(scene, drift);
      renderer.render(scene, camera);
    },
    dispose: () => {
      canvas.removeEventListener("webglcontextlost", lost);
      rig.dispose();
      studio.dispose();
      renderer.dispose();
    },
  };
}
