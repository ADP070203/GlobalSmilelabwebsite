/**
 * Materials for the crown story.
 *
 * The crown is one physically based material that is taken through its
 * states by a few uniforms: the blue design surface, milled chalk with fine
 * tool lines, shaded ceramic, and the glaze. Model, block and holder are
 * plain matte or satin materials. Scan and wireframe are unlit shaders in the
 * lab blue.
 */
import {
  AddEquation,
  Color,
  CustomBlending,
  DoubleSide,
  DstAlphaFactor,
  NormalBlending,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ZeroFactor,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  ShaderMaterial,
  Vector2,
  Vector3,
  type IUniform,
  type Material,
} from 'three';
import { COLORS } from './constants';

type Uniforms = Record<string, IUniform>;

// ---------------------------------------------------------------------------
// Crown

export interface CrownUniforms extends Uniforms {
  uShade: { value: number };
  uGlaze: { value: number };
  uMill: { value: number };
  uDesign: { value: number };
  uSeat: { value: number };
  uFillY: { value: number };
  /** World position of the key light, for the warmth that bleeds past the terminator. */
  uKeyPosition: { value: Vector3 };
}

export interface CrownMaterial {
  material: MeshPhysicalMaterial;
  uniforms: CrownUniforms;
}

const GLAZED = { roughness: 0.17, clearcoat: 0.6, clearcoatRoughness: 0.1 } as const;
const CHALK = { roughness: 0.94 } as const;

export function createCrownMaterial(keyPosition: Vector3): CrownMaterial {
  const uniforms: CrownUniforms = {
    uShade: { value: 1 },
    uGlaze: { value: 1 },
    uMill: { value: 0 },
    uDesign: { value: 0 },
    uSeat: { value: 0 },
    uFillY: { value: 10 },
    uKeyPosition: { value: keyPosition },
  };
  const material = new MeshPhysicalMaterial({
    name: 'crown',
    color: new Color(COLORS.enamel),
    metalness: 0,
    roughness: GLAZED.roughness,
    clearcoat: GLAZED.clearcoat,
    clearcoatRoughness: GLAZED.clearcoatRoughness,
    ior: 1.5,
    dithering: true,
  });
  const chalk = new Color(COLORS.chalk);

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, { uChalk: { value: chalk } });
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
attribute vec3 aTint;
attribute float aAo;
attribute float aSeat;
varying vec3 vTint;
varying float vAo;
varying float vSeat;
varying vec3 vLocal;`,
      )
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvTint = aTint;\nvAo = aAo;\nvSeat = aSeat;\nvLocal = position;',
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
uniform float uShade;
uniform float uGlaze;
uniform float uMill;
uniform float uDesign;
uniform float uSeat;
uniform float uFillY;
uniform vec3 uChalk;
uniform vec3 uKeyPosition;
varying vec3 vTint;
varying float vAo;
varying float vSeat;
varying vec3 vLocal;
float shadeHere;`,
      )
      .replace(
        '#include <clipping_planes_fragment>',
        /* glsl */ `#include <clipping_planes_fragment>
// The shade rises from the cervical margin to the cusps.
shadeHere = smoothstep( 0.0, 1.0, uShade * 1.7 - ( vLocal.y / 0.72 ) * 0.7 );`,
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `#include <color_fragment>
{
  vec3 shaded = diffuseColor.rgb * vTint;
  vec3 chalk = uChalk * ( 1.0 - 0.2 * vAo );
  diffuseColor.rgb = mix( chalk, shaded, shadeHere );
  diffuseColor.rgb *= 1.0 - 0.6 * uSeat * vSeat;
  // The design surface fills in from the margin up.
  diffuseColor.a *= 1.0 - smoothstep( uFillY - 0.12, uFillY, vLocal.y );
}`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `#include <normal_fragment_maps>
if ( uMill > 0.0 ) {
  // Tool lines of the milling strategy: fine level lines around the axis.
  vec3 upView = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
  float line = sin( vLocal.y * 300.0 + 1.4 * sin( vLocal.x * 5.0 + vLocal.z * 4.0 ) );
  normal = normalize( normal + upView * ( 0.13 * uMill * line ) );
}
{
  // Enamel depth: facing the camera a touch deeper and warmer, grazing edges lighter and cooler.
  float facing = saturate( dot( normal, normalize( vViewPosition ) ) );
  float edge = pow( 1.0 - facing, 2.5 );
  vec3 core = vec3( 0.968, 0.95, 0.905 );
  vec3 rim = vec3( 1.04, 1.05, 1.07 );
  diffuseColor.rgb *= mix( vec3( 1.0 ), mix( core, rim, edge ), shadeHere * ( 0.35 + 0.65 * uGlaze ) );
}`,
      )
      .replace(
        '#include <lights_fragment_end>',
        /* glsl */ `#include <lights_fragment_end>
#ifdef USE_CLEARCOAT
  clearcoatSpecularIndirect *= 7.0;
  clearcoatSpecularDirect *= 3.2;
#endif
{
  // Light carried through the ceramic: a warm wrap past the terminator.
  vec3 keyView = ( viewMatrix * vec4( uKeyPosition, 1.0 ) ).xyz;
  vec3 toKey = normalize( keyView + vViewPosition );
  float ndl = dot( normal, toKey );
  float wrap = saturate( ( ndl + 0.6 ) / 1.6 ) - saturate( ndl );
  reflectedLight.directDiffuse += shadeHere * 1.15 * wrap * diffuseColor.rgb * vec3( 1.0, 0.84, 0.66 );
}`,
      )
      .replace(
        '#include <dithering_fragment>',
        /* glsl */ `#include <dithering_fragment>
if ( uDesign > 0.0 ) {
  // The design: a smooth, untextured surface in the lab blue, lit from the key's side.
  vec3 lightView = normalize( vec3( -0.5, 0.62, 0.6 ) );
  float lambert = saturate( 0.5 + 0.5 * dot( normal, lightView ) );
  float facing = saturate( dot( normal, normalize( vViewPosition ) ) );
  vec3 design = mix( vec3( 0.13, 0.33, 0.5 ), vec3( 0.66, 0.84, 0.96 ), pow( lambert, 1.5 ) );
  design += vec3( 0.1, 0.12, 0.12 ) * pow( 1.0 - facing, 3.0 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, design, uDesign );
}`,
      );
  };
  material.customProgramCacheKey = () => 'crown-story-v2';
  return { material, uniforms };
}

/** Roughness and glaze follow the finishing: chalk, then ceramic, then the glaze. */
export function setCrownFinish(crown: CrownMaterial, shade: number, glaze: number, mill: number): void {
  const { material, uniforms } = crown;
  uniforms.uShade.value = shade;
  uniforms.uGlaze.value = glaze;
  uniforms.uMill.value = mill;
  // Shading alone leaves a satin, sintered surface; the glaze brings the gloss.
  const satin = 0.56;
  const rough = CHALK.roughness + (satin - CHALK.roughness) * shade;
  material.roughness = rough + (GLAZED.roughness - rough) * glaze;
  // Never exactly 0: that would switch the clearcoat code path off and recompile mid-story.
  material.clearcoat = Math.max(0.0001, GLAZED.clearcoat * glaze);
}

// ---------------------------------------------------------------------------
// Matte and satin solids

export interface FadingMaterial<T extends Material = Material> {
  material: T;
  uniforms: Uniforms;
}

/** The printed model. `aAo` and `aCrown` darken the gum line, the embrasures and the seat. */
export function createModelMaterial(): FadingMaterial<MeshStandardMaterial> {
  const uniforms: Uniforms = { uSeat: { value: 0 } };
  const material = new MeshStandardMaterial({
    name: 'model',
    color: new Color(COLORS.model),
    metalness: 0,
    roughness: 0.78,
    dithering: true,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aAo;\nattribute float aCrown;\nvarying vec2 vOcc;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOcc = vec2( aAo, aCrown );');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uSeat;\nvarying vec2 vOcc;')
      .replace(
        '#include <color_fragment>',
        '#include <color_fragment>\ndiffuseColor.rgb *= ( 1.0 - 0.62 * vOcc.x ) * ( 1.0 - 0.6 * uSeat * vOcc.y );',
      );
  };
  material.customProgramCacheKey = () => 'crown-model-v1';
  return { material, uniforms };
}

/** Pre-sintered ceramic block. `stripes` adds the tool marks on the milled face (along Z). */
export function createChalkMaterial(stripes: boolean): MeshStandardMaterial {
  const material = new MeshStandardMaterial({
    name: stripes ? 'chalk-milled' : 'chalk',
    color: new Color(COLORS.block),
    metalness: 0,
    roughness: 0.94,
    dithering: true,
  });
  if (stripes) {
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vStripe;\nvarying float vStripeAt;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nvStripe = normalize( normalMatrix * vec3( 0.0, 0.0, 1.0 ) );\nvStripeAt = position.z;',
        );
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vStripe;\nvarying float vStripeAt;')
        .replace(
          '#include <normal_fragment_maps>',
          '#include <normal_fragment_maps>\nnormal = normalize( normal + vStripe * ( 0.16 * sin( vStripeAt * 170.0 ) ) );',
        );
    };
    material.customProgramCacheKey = () => 'crown-chalk-milled-v1';
  }
  return material;
}

export function createMetalMaterial(color: string, roughness: number): MeshStandardMaterial {
  const material = new MeshStandardMaterial({ color: new Color(color), metalness: 1, roughness, dithering: true });
  // The metal takes its picture of the key from the environment panel alone,
  // turned down so the highlight stays below white.
  material.envMapIntensity = 0.5;
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <lights_fragment_end>',
      '#include <lights_fragment_end>\nreflectedLight.directSpecular *= 0.0;',
    );
  };
  material.customProgramCacheKey = () => 'crown-metal-v1';
  return material;
}

/** Set a material's opacity, switching its transparent flag only when it has to change. */
export function setOpacity(material: Material, opacity: number): void {
  const transparent = opacity < 0.999;
  if (material.transparent !== transparent) {
    material.transparent = transparent;
    material.needsUpdate = true;
  }
  material.opacity = opacity;
}

// ---------------------------------------------------------------------------
// Scan and wireframe (unlit, written straight in sRGB so the blue is exact)

const scanColour = () => {
  const c = new Color(COLORS.scan);
  // ShaderMaterial output is not converted: give it the sRGB numbers.
  return new Vector3(...c.clone().convertLinearToSRGB().toArray());
};

/**
 * "Paint on the surface": the layer colours what is already drawn and adds no
 * coverage of its own. The shader writes premultiplied colour, which is scaled
 * by the coverage underneath, so the frame's alpha plane stays the smooth
 * silhouette of the scan body and its colour stays clean where that body is
 * see-through. Both matter for the weight of the WebP frames.
 */
const PAINT_ON_SURFACE = {
  blending: CustomBlending,
  blendEquation: AddEquation,
  blendSrc: DstAlphaFactor,
  blendDst: OneMinusSrcAlphaFactor,
  blendSrcAlpha: ZeroFactor,
  blendDstAlpha: OneFactor,
} as const;

/** Switch a points or line material between ordinary blending and painting on the surface. */
export function setPaintOnSurface(material: ShaderMaterial, on: boolean): void {
  if ((material.uniforms.uPaint.value === 1) === on) return;
  material.uniforms.uPaint.value = on ? 1 : 0;
  if (on) Object.assign(material, PAINT_ON_SURFACE);
  else material.blending = NormalBlending;
}

/** Shared by every scan and wire layer, so one sweep drives points, lines and surface. */
export interface SweepUniforms extends Uniforms {
  uColor: { value: Vector3 };
  uOpacity: { value: number };
  /** Sweep axis in object space, and the position of the front on it. */
  uAxis: { value: Vector3 };
  /** 1 = the sweep grows outward from the stump instead of along the axis. */
  uRadial: { value: number };
  uFront: { value: number };
  /** 1 = fade everything beyond the stump back. */
  uFocus: { value: number };
}

export function createSweepUniforms(axis: Vector3): SweepUniforms {
  return {
    uColor: { value: scanColour() },
    uOpacity: { value: 1 },
    uAxis: { value: axis },
    uRadial: { value: 0 },
    uFront: { value: 10 },
    uFocus: { value: 0 },
  };
}

const SWEEP_PARS = /* glsl */ `
uniform vec3 uAxis;
uniform float uFront;
uniform float uFocus;
uniform float uRadial;
float sweepCoord( vec3 p ) {
  return mix( dot( p, uAxis ), length( vec3( p.x, ( p.y - 0.15 ) * 0.9, p.z * 0.8 ) ), uRadial );
}
float sweepAt( vec3 p, float jitter ) {
  return 1.0 - smoothstep( uFront - 0.1, uFront, sweepCoord( p ) + jitter );
}
float focusAt( vec3 p ) {
  float away = max( smoothstep( 0.5, 0.74, abs( p.x ) ), smoothstep( -0.12, -0.34, p.y ) );
  return 1.0 - uFocus * mix( 0.12, 1.0, away );
}`;

/** The point cloud: round points, hidden on the far side, brighter where the sweep has just passed. */
export function createPointsMaterial(sweep: SweepUniforms): ShaderMaterial {
  return new ShaderMaterial({
    name: 'scan-points',
    transparent: true,
    depthWrite: false,
    uniforms: { ...sweep, uSize: { value: 2 }, uPaint: { value: 0 } },
    vertexShader: /* glsl */ `
${SWEEP_PARS}
uniform float uSize;
attribute float aSeed;
varying float vAlpha;
varying float vFresh;
void main() {
  vec4 mv = modelViewMatrix * vec4( position, 1.0 );
  vec3 n = normalize( normalMatrix * normal );
  float facing = dot( n, normalize( -mv.xyz ) );
  float jitter = ( aSeed - 0.5 ) * 0.36;
  float shown = sweepAt( position, jitter );
  vFresh = shown * smoothstep( uFront - 0.5, uFront - 0.08, sweepCoord( position ) + jitter );
  // In the design beat the points step back and leave the clean mesh.
  vAlpha = shown * smoothstep( -0.05, 0.2, facing ) * ( 1.0 - uFocus ) * ( 0.55 + 0.45 * aSeed );
  gl_PointSize = uSize * ( 0.8 + 0.5 * fract( aSeed * 7.0 ) ) * ( 1.0 + 0.7 * vFresh );
  gl_Position = projectionMatrix * mv;
  // A little toward the camera, so points sit on the mesh instead of in it.
  gl_Position.z -= 0.0006 * gl_Position.w;
}`,
    fragmentShader: /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uPaint;
varying float vAlpha;
varying float vFresh;
void main() {
  float d = length( gl_PointCoord - 0.5 );
  float disc = 1.0 - smoothstep( 0.32, 0.5, d );
  vec3 c = mix( uColor, vec3( 0.86, 0.94, 1.0 ), 0.55 * vFresh );
  float a = disc * vAlpha * uOpacity;
  if ( a < 0.004 ) discard;
  gl_FragColor = vec4( c * mix( 1.0, a, uPaint ), a );
}`,
  });
}

/** Hairlines. Each copy is shifted by a fraction of a pixel pair to give the line its width. */
export function createLineMaterial(
  sweep: SweepUniforms,
  offset: Vector2,
  strength: number,
  depthTest: boolean,
  /** Draw only on what is already there: the lines add no coverage of their own (see ASSETS.md, frame weight). */
  onSurface = false,
): ShaderMaterial {
  return new ShaderMaterial({
    name: 'scan-lines',
    transparent: true,
    depthWrite: false,
    depthTest,
    ...(onSurface ? PAINT_ON_SURFACE : {}),
    uniforms: { ...sweep, uOffset: { value: offset }, uStrength: { value: strength }, uPaint: { value: onSurface ? 1 : 0 } },
    vertexShader: /* glsl */ `
${SWEEP_PARS}
uniform vec2 uOffset;
varying float vAlpha;
void main() {
  float focus = focusAt( position );
  vAlpha = sweepAt( position, 0.0 ) * focus;
  // Same order of operations as the built-in materials, so depth matches the depth-only pass exactly.
  gl_Position = projectionMatrix * ( modelViewMatrix * vec4( position, 1.0 ) );
  gl_Position.xy += uOffset * gl_Position.w;
  gl_Position.z -= 0.0003 * gl_Position.w;
}`,
    fragmentShader: /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uStrength;
uniform float uPaint;
varying float vAlpha;
void main() {
  float a = vAlpha * uOpacity * uStrength;
  gl_FragColor = vec4( uColor * mix( 1.0, a, uPaint ), a );
}`,
  });
}

/**
 * The body of the scan under the mesh. It also writes depth, so points and
 * lines on the far side of the model stay hidden.
 */
export function createScanSurfaceMaterial(sweep: SweepUniforms): ShaderMaterial {
  return new ShaderMaterial({
    name: 'scan-surface',
    transparent: true,
    depthWrite: true,
    side: DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2,
    uniforms: { ...sweep },
    vertexShader: /* glsl */ `
${SWEEP_PARS}
varying float vAlpha;
varying vec3 vNormal;
void main() {
  vAlpha = sweepAt( position, 0.0 ) * focusAt( position );
  vNormal = normalize( normalMatrix * normal );
  // Same order of operations as the built-in materials, so depth matches the depth-only pass exactly.
  gl_Position = projectionMatrix * ( modelViewMatrix * vec4( position, 1.0 ) );
}`,
    fragmentShader: /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
varying float vAlpha;
varying vec3 vNormal;
void main() {
  vec3 n = normalize( vNormal );
  if ( ! gl_FrontFacing ) n = -n;
  float lambert = clamp( 0.5 + 0.5 * dot( n, normalize( vec3( -0.5, 0.62, 0.6 ) ) ), 0.0, 1.0 );
  // Opaque where the scan exists: a dark blue body that the mesh and the points sit on.
  vec3 c = mix( vec3( 0.045, 0.17, 0.25 ), vec3( 0.2, 0.41, 0.56 ), lambert * lambert );
  gl_FragColor = vec4( c, vAlpha * uOpacity );
}`,
  });
}
