/**
 * The studio: one custom environment and one soft key light (DESIGN.md section 5).
 *
 * The environment is a single shaded sphere seen from the inside: a dark teal
 * room, one bright soft panel where the key light is, and one large dim teal
 * panel on the right (azimuth +100 degrees) so the shadow side of the
 * ceramic reads teal instead of black. No floor, no rim light.
 */
import {
  BackSide,
  Color,
  Mesh,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  type Texture,
  type WebGLRenderer,
} from 'three';
import { COLORS, KEY_LIGHT } from './constants';

/** Tuned by eye against DESIGN.md section 3. Radiance values are linear. */
export const STUDIO = {
  /** `scene.environmentIntensity` (the spec's envMapIntensity). */
  environmentIntensity: 0.7,
  /** Room radiance = the room colour times this. */
  roomGain: 2.4,
  /** Radiance of the key panel in the reflection. */
  keyPanel: 3.0,
  /** Half extents of the key panel as tangents (width, height), and edge softness. */
  keyPanelSize: [0.7, 1.6] as const,
  keyPanelSoftness: 0.8,
  /** Radiance of the fill panel, as a fraction of the key panel (spec: about 15 percent). */
  fillFraction: 0.12,
  fillAzimuthDeg: 100,
  fillElevationDeg: 6,
  fillPanelSize: [0.45, 1.1] as const,
  fillPanelSoftness: 0.4,
  /** Intensity of the 3 x 3 rectangular key light. */
  keyLightIntensity: 7.6,
} as const;

const vertexShader = /* glsl */ `
varying vec3 vDirection;
void main() {
  vDirection = normalize( position );
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`;

const fragmentShader = /* glsl */ `
varying vec3 vDirection;
uniform vec3 uRoom;
uniform vec3 uKey;
uniform vec3 uFill;
uniform vec3 uKeyDir;
uniform vec3 uFillDir;
uniform vec3 uKeySize;
uniform vec3 uFillSize;

float panel( vec3 d, vec3 fwd, vec3 size ) {
  float f = dot( d, fwd );
  if ( f <= 0.0 ) return 0.0;
  vec3 right = normalize( cross( vec3( 0.0, 1.0, 0.0 ), fwd ) );
  vec3 up = cross( fwd, right );
  float u = abs( dot( d, right ) / f );
  float v = abs( dot( d, up ) / f );
  float s = size.z;
  return ( 1.0 - smoothstep( size.x - s, size.x + s, u ) ) * ( 1.0 - smoothstep( size.y - s, size.y + s, v ) );
}

void main() {
  vec3 d = normalize( vDirection );
  vec3 c = uRoom;
  c += uFill * panel( d, uFillDir, uFillSize );
  c += uKey * panel( d, uKeyDir, uKeySize );
  gl_FragColor = vec4( c, 1.0 );
}`;

/** The studio as a scene, ready for a PMREM generator or a cube camera. */
export function createStudioEnvironmentScene(): Scene {
  const scene = new Scene();
  scene.name = 'studio-environment';

  const room = new Color(COLORS.room).multiplyScalar(STUDIO.roomGain);
  const key = new Color(COLORS.key).multiplyScalar(STUDIO.keyPanel);
  // The fill keeps the hue of the glow colour at a set fraction of the key's luminance.
  const fill = new Color(COLORS.fill);
  const luminance = (c: Color) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
  fill.multiplyScalar((luminance(key) * STUDIO.fillFraction) / luminance(fill));

  const az = (STUDIO.fillAzimuthDeg * Math.PI) / 180;
  const el = (STUDIO.fillElevationDeg * Math.PI) / 180;

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    side: BackSide,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      uRoom: { value: room },
      uKey: { value: key },
      uFill: { value: fill },
      uKeyDir: { value: new Vector3(...KEY_LIGHT.position).normalize() },
      uFillDir: { value: new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)) },
      uKeySize: { value: new Vector3(STUDIO.keyPanelSize[0], STUDIO.keyPanelSize[1], STUDIO.keyPanelSoftness) },
      uFillSize: { value: new Vector3(STUDIO.fillPanelSize[0], STUDIO.fillPanelSize[1], STUDIO.fillPanelSoftness) },
    },
  });
  const sphere = new Mesh(new SphereGeometry(20, 48, 32), material);
  sphere.name = 'studio-room';
  scene.add(sphere);
  return scene;
}

export interface StudioEnvironment {
  texture: Texture;
  dispose: () => void;
}

/** Bake the studio into a prefiltered environment map for `scene.environment`. */
export function createStudioEnvironment(renderer: WebGLRenderer): StudioEnvironment {
  const pmrem = new PMREMGenerator(renderer);
  const envScene = createStudioEnvironmentScene();
  const target = pmrem.fromScene(envScene, 0, 0.1, 100);
  envScene.traverse((object) => {
    const mesh = object as Mesh;
    if (mesh.isMesh) {
      mesh.geometry.dispose();
      (mesh.material as ShaderMaterial).dispose();
    }
  });
  pmrem.dispose();
  return { texture: target.texture, dispose: () => target.dispose() };
}
