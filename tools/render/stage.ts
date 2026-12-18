/**
 * Browser side of the offline renderer. Loaded by render.mjs inside headless
 * Chromium. Builds the same scene the site uses (src/three/crown) and exposes
 * `window.stage.render(job)`, which returns a PNG data URL of the
 * supersampled frame with a transparent background.
 */
import * as THREE from 'three';
import {
  CAMERA,
  STRIP,
  applyCrownPose,
  applyStudioEnvironment,
  configureCrownRenderer,
  createCrownCamera,
  createCrownRig,
  createStudioEnvironment,
  type CrownRig,
} from '../../src/three/crown';

export interface RenderJob {
  /** Size of the rendered canvas in pixels (already multiplied by the supersampling factor). */
  width: number;
  height: number;
  /** Supersampling factor: hairlines are drawn this many pixels wide. */
  ss: number;
  /** Story progress, 0 to 1. */
  progress?: number;
  /** The part of the frame the object may use, as width / height. */
  strip?: number;
  /** Free camera for review shots: orbit around a target, in degrees and units. */
  camera?: { azimuthDeg: number; elevationDeg: number; distance: number; target: [number, number, number] };
  /** Light drift in radians, for testing the hero idle. */
  drift?: number;
  /** Density of scan and wireframe (default 1). */
  detail?: number;
}

interface Stage {
  info: () => Record<string, unknown>;
  render: (job: RenderJob) => Promise<string>;
}

const canvas = document.createElement('canvas');
document.body.appendChild(canvas);

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  premultipliedAlpha: true,
  preserveDrawingBuffer: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(1);
configureCrownRenderer(renderer);

const scene = new THREE.Scene();
// `?quality=realtime` renders the lighter crown the site's live hero uses.
const quality = new URLSearchParams(location.search).get('quality') === 'realtime' ? 'realtime' : 'offline';
let rig: CrownRig = createCrownRig({ quality, scope: 'story' });
scene.add(rig.object);
let rigDetail = 1;

/** Rebuild the rig with another scan density (the phone frames use a coarser mesh). */
function setDetail(detail: number): void {
  if (detail === rigDetail) return;
  scene.remove(rig.object);
  rig.dispose();
  rig = createCrownRig({ quality, scope: 'story', detail });
  scene.add(rig.object);
  rigDetail = detail;
}
const studio = createStudioEnvironment(renderer);
applyStudioEnvironment(scene, studio.texture);
const camera = createCrownCamera(16 / 9);

async function render(job: RenderJob): Promise<string> {
  const { width, height } = job;
  setDetail(job.detail ?? 1);
  renderer.setSize(width, height, false);
  rig.setResolution(width, height, job.ss);
  camera.aspect = width / height;
  camera.fov = CAMERA.fov;
  applyCrownPose(rig, camera, job.progress ?? 0, job.strip ?? STRIP.desktop);
  rig.setLightDrift(scene, job.drift ?? 0);
  if (job.camera) {
    const az = (job.camera.azimuthDeg * Math.PI) / 180;
    const el = (job.camera.elevationDeg * Math.PI) / 180;
    const d = job.camera.distance;
    const [tx, ty, tz] = job.camera.target;
    camera.position.set(tx + Math.sin(az) * Math.cos(el) * d, ty + Math.sin(el) * d, tz + Math.cos(az) * Math.cos(el) * d);
    camera.up.set(0, 1, 0);
    camera.lookAt(tx, ty, tz);
  }
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  renderer.render(scene, camera);
  return canvas.toDataURL('image/png');
}

const stage: Stage = {
  info: () => {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      three: THREE.REVISION,
      gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'unknown',
      samples: gl.getParameter(gl.SAMPLES),
      triangles: rig.triangleCount,
      realtimeTriangles: (() => {
        const light = createCrownRig({ quality: 'realtime', scope: 'hero' });
        const n = light.triangleCount;
        light.dispose();
        return n;
      })(),
    };
  },
  render,
};

(window as unknown as { stage: Stage }).stage = stage;
