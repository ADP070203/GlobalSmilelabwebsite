/**
 * The crown rig: everything the story shows, on one turntable, plus the key
 * light. Used unchanged by the offline renderer and by the real-time hero
 * (which builds only the crown).
 */
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CylinderGeometry,
  Group,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  RectAreaLight,
  SRGBColorSpace,
  Vector2,
  Vector3,
  type Material,
  type Object3D,
  type Scene,
  type ShaderMaterial,
  type Texture,
  type WebGLRenderer,
} from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { BLOCK, CAMERA, COLORS, KEY_LIGHT, STRIP } from './constants';
import { STUDIO } from './environment';
import { createCrownGeometry } from './geometry/crown';
import { createModelGeometries, createScanGeometries } from './geometry/model';
import { createSolidGeometry, edgePositions } from './geometry/solid';
import { crownField } from './fields';
import {
  createChalkMaterial,
  createCrownMaterial,
  createLineMaterial,
  createMetalMaterial,
  createModelMaterial,
  createPointsMaterial,
  createScanSurfaceMaterial,
  createSweepUniforms,
  setCrownFinish,
  setOpacity,
  setPaintOnSurface,
  type CrownMaterial,
  type SweepUniforms,
} from './materials';
import { distanceForView, getCrownPose, type CrownPose } from './pose';

export interface CrownRigOptions {
  /** 'realtime' is light enough for the live hero; 'offline' is denser for frames and stills. */
  quality?: 'realtime' | 'offline';
  /** 'hero' builds only the finished crown; 'story' builds everything. */
  scope?: 'hero' | 'story';
  /** Density of the scan mesh, point cloud and design wireframe: 1 for the desktop frames, lower for phone frames. */
  detail?: number;
}

export interface CrownRig {
  /** Add this to the scene. Contains the turntable and the key light. */
  object: Group;
  turntable: Group;
  crown: Mesh;
  keyLight: RectAreaLight;
  /** Hero idle: turn the light (environment and key together) around the vertical axis. */
  setLightDrift: (scene: Scene, radians: number) => void;
  /** Tell the hairlines and points how large the render target is, and how wide to draw. */
  setResolution: (width: number, height: number, lineWidth: number) => void;
  /** Write a pose onto the rig. */
  apply: (pose: CrownPose) => void;
  triangleCount: number;
  dispose: () => void;
}

let areaLightReady = false;

/** Hairline copies: an n by n block of pixel offsets gives a line n pixels wide in the render target. */
const MAX_LINE_WIDTH = 3;

interface LineSet {
  group: Group;
  materials: ShaderMaterial[];
  offsets: Vector2[];
}

function createLineSet(
  geometry: BufferGeometry,
  sweep: SweepUniforms,
  strength: number,
  depthTest: boolean,
  renderOrder: number,
  onSurface = false,
): LineSet {
  const group = new Group();
  const materials: ShaderMaterial[] = [];
  const offsets: Vector2[] = [];
  for (let i = 0; i < MAX_LINE_WIDTH * MAX_LINE_WIDTH; i++) {
    const offset = new Vector2();
    const material = createLineMaterial(sweep, offset, strength, depthTest, onSurface);
    const lines = new LineSegments(geometry, material);
    lines.renderOrder = renderOrder;
    lines.frustumCulled = false;
    group.add(lines);
    materials.push(material);
    offsets.push(offset);
  }
  return { group, materials, offsets };
}

function boxEdges(): BufferGeometry {
  const { minX, maxX, minY, maxY, halfZ } = BLOCK;
  const c = (i: number): [number, number, number] => [i & 1 ? maxX : minX, i & 2 ? maxY : minY, i & 4 ? halfZ : -halfZ];
  const out: number[] = [];
  for (let a = 0; a < 8; a++) for (const bit of [1, 2, 4]) if (!(a & bit)) out.push(...c(a), ...c(a | bit));
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(out), 3));
  return geometry;
}

export function createCrownRig(options: CrownRigOptions = {}): CrownRig {
  const offline = options.quality === 'offline';
  const story = options.scope === 'story';
  const detail = options.detail ?? 1;
  if (!areaLightReady) {
    RectAreaLightUniformsLib.init();
    areaLightReady = true;
  }
  const disposables: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const keyPosition = new Vector3(...KEY_LIGHT.position);
  const keyLight = new RectAreaLight(new Color(COLORS.key), STUDIO.keyLightIntensity, KEY_LIGHT.width, KEY_LIGHT.height);
  keyLight.name = 'key';
  keyLight.position.copy(keyPosition);
  keyLight.lookAt(0, 0, 0);

  const turntable = new Group();
  turntable.name = 'crown-story';

  // ---- Crown ---------------------------------------------------------------
  const crownMaterial: CrownMaterial = createCrownMaterial(keyPosition);
  keep(crownMaterial.material);
  const crownGeometry = keep(createCrownGeometry({ segments: offline ? 176 : 64 }));
  const crown = new Mesh(crownGeometry, crownMaterial.material);
  crown.name = 'crown';
  crown.renderOrder = 11;
  const crownGroup = new Group();
  crownGroup.add(crown);
  turntable.add(crownGroup);
  let triangleCount = (crownGeometry.index?.count ?? 0) / 3;

  // Depth-only twin: while the crown is see-through it is drawn as one layer.
  const depthOnly = keep(new MeshBasicMaterial({ colorWrite: false, transparent: true }));
  const depthTwin = (mesh: Mesh, renderOrder: number) => {
    const twin = new Mesh(mesh.geometry, depthOnly);
    twin.renderOrder = renderOrder;
    twin.visible = false;
    return twin;
  };
  const crownDepth = depthTwin(crown, 10);
  crownGroup.add(crownDepth);

  // ---- Story parts (offline only) -----------------------------------------
  let wire: { back: LineSet; front: LineSet; sweep: SweepUniforms } | null = null;
  let scan: { group: Group; sweepPoints: SweepUniforms; sweepMesh: SweepUniforms; points: ShaderMaterial; lines: LineSet } | null = null;
  let model: { group: Group; meshes: Mesh[]; twins: Mesh[]; material: ReturnType<typeof createModelMaterial> } | null = null;
  let block: {
    group: Group;
    body: Mesh;
    sprue: Mesh;
    holder: Group;
    bur: Group;
    outline: LineSet;
    outlineSweep: SweepUniforms;
    solids: Material[];
    burMaterials: Material[];
  } | null = null;
  const lineSets: LineSet[] = [];

  if (story) {
    // Design wireframe: the quad mesh of a coarse crown, hidden lines dimmed.
    const coarse = createSolidGeometry({ field: crownField, centre: [0, 0.26, 0], segments: Math.round(15 * Math.sqrt(detail)), upBias: 0.8, reach: 1.4 });
    const wireGeometry = keep(new BufferGeometry());
    wireGeometry.setAttribute('position', new BufferAttribute(edgePositions(coarse, true), 3));
    coarse.dispose();
    const wireSweep = createSweepUniforms(new Vector3(0, 1, 0));
    const back = createLineSet(wireGeometry, wireSweep, 0.2, false, 12);
    const front = createLineSet(wireGeometry, wireSweep, 0.85, true, 13);
    crownGroup.add(back.group, front.group);
    wire = { back, front, sweep: wireSweep };
    lineSets.push(back, front);

    // Scan: surface (also the depth mask), triangle edges, point cloud.
    const geometries = createScanGeometries(detail);
    keep(geometries.points);
    keep(geometries.surface);
    keep(geometries.edges);
    const sweepPoints = createSweepUniforms(new Vector3(1, 0, 0));
    const sweepMesh = createSweepUniforms(new Vector3(1, 0, 0));
    sweepPoints.uRadial.value = 1;
    sweepMesh.uRadial.value = 1;
    const surfaceMaterial = keep(createScanSurfaceMaterial(sweepMesh));
    const surface = new Mesh(geometries.surface, surfaceMaterial);
    surface.renderOrder = 1;
    // Depth first, so the body is one layer deep wherever it is see-through.
    const surfaceDepth = new Mesh(
      geometries.surface,
      keep(
        new MeshBasicMaterial({
          colorWrite: false,
          transparent: true,
          side: surfaceMaterial.side,
          polygonOffset: true,
          polygonOffsetFactor: 2,
          polygonOffsetUnits: 2,
        }),
      ),
    );
    surfaceDepth.renderOrder = 0;
    const scanLines = createLineSet(geometries.edges, sweepMesh, 0.5, true, 2, true);
    const pointsMaterial = keep(createPointsMaterial(sweepPoints));
    const points = new Points(geometries.points, pointsMaterial);
    points.renderOrder = 3;
    const scanGroup = new Group();
    scanGroup.name = 'scan';
    scanGroup.add(surfaceDepth, surface, scanLines.group, points);
    turntable.add(scanGroup);
    scan = { group: scanGroup, sweepPoints, sweepMesh, points: pointsMaterial, lines: scanLines };
    lineSets.push(scanLines);

    // Printed model.
    const modelMaterial = createModelMaterial();
    keep(modelMaterial.material);
    const modelGroup = new Group();
    modelGroup.name = 'model';
    const meshes: Mesh[] = [];
    const twins: Mesh[] = [];
    for (const part of createModelGeometries(offline ? 'offline' : 'realtime')) {
      keep(part.geometry);
      const mesh = new Mesh(part.geometry, modelMaterial.material);
      mesh.name = part.name;
      mesh.renderOrder = 5;
      const twin = depthTwin(mesh, 4);
      modelGroup.add(twin, mesh);
      meshes.push(mesh);
      twins.push(twin);
      triangleCount += (part.geometry.index?.count ?? 0) / 3;
    }
    turntable.add(modelGroup);
    model = { group: modelGroup, meshes, twins, material: modelMaterial };

    // Block, sprue, holder, bur.
    const chalk = keep(createChalkMaterial(false));
    const milled = keep(createChalkMaterial(true));
    const metal = keep(createMetalMaterial(COLORS.holder, 0.3));
    const burShank = keep(createMetalMaterial(COLORS.holder, 0.24));
    const burTip = keep(createMetalMaterial('#9aa1a3', 0.62));
    const blockGroup = new Group();
    blockGroup.name = 'block';
    // Unit box with its +X face at the origin, so scaling on X moves only the milled face.
    const boxGeometry = keep(new BoxGeometry(1, 1, 1));
    boxGeometry.translate(-0.5, 0, 0);
    // Material order: +x, -x, +y, -y, +z, -z. The -x face is the one being milled.
    const body = new Mesh(boxGeometry, [chalk, milled, chalk, chalk, chalk, chalk]);
    body.position.set(BLOCK.maxX, (BLOCK.minY + BLOCK.maxY) / 2, 0);
    body.renderOrder = 20;
    const sprueLength = BLOCK.stubX + 0.02 - 0.4;
    const sprueGeometry = keep(new CylinderGeometry(BLOCK.sprueRadius, BLOCK.sprueRadius * 1.25, sprueLength, 40));
    sprueGeometry.rotateZ(-Math.PI / 2);
    const sprue = new Mesh(sprueGeometry, chalk);
    sprue.position.set(0.4 + sprueLength / 2, BLOCK.sprueY, 0);
    sprue.renderOrder = 19;
    const holder = new Group();
    const pinGeometry = keep(new CylinderGeometry(BLOCK.holderRadius * 0.62, BLOCK.holderRadius * 0.62, BLOCK.holderLength, 56));
    pinGeometry.rotateZ(-Math.PI / 2);
    const pin = new Mesh(pinGeometry, metal);
    pin.position.set(BLOCK.maxX + BLOCK.holderLength / 2, (BLOCK.minY + BLOCK.maxY) / 2, 0);
    const flangeGeometry = keep(new CylinderGeometry(BLOCK.holderRadius, BLOCK.holderRadius, 0.07, 56));
    flangeGeometry.rotateZ(-Math.PI / 2);
    const flange = new Mesh(flangeGeometry, metal);
    flange.position.set(BLOCK.maxX + 0.035, (BLOCK.minY + BLOCK.maxY) / 2, 0);
    holder.add(pin, flange);
    pin.renderOrder = 19;
    flange.renderOrder = 19;

    // Bur: a slim tool standing at the milled face.
    const bur = new Group();
    const cutLength = BLOCK.maxY - BLOCK.minY + 0.1;
    const tipGeometry = keep(new CylinderGeometry(0.036, 0.03, cutLength, 28));
    const tip = new Mesh(tipGeometry, burTip);
    tip.position.y = BLOCK.minY - 0.04 + cutLength / 2;
    const shankGeometry = keep(new CylinderGeometry(0.05, 0.05, 0.34, 28));
    const shank = new Mesh(shankGeometry, burShank);
    shank.position.y = BLOCK.maxY + 0.06 + 0.17;
    const neckGeometry = keep(new CylinderGeometry(0.05, 0.036, 0.05, 28));
    const neck = new Mesh(neckGeometry, burShank);
    neck.position.y = BLOCK.maxY + 0.06 - 0.025 + 0.025;
    bur.add(tip, neck, shank);
    for (const child of bur.children) child.renderOrder = 21;

    const outlineSweep = createSweepUniforms(new Vector3(0, 1, 0));
    const outline = createLineSet(keep(boxEdges()), outlineSweep, 0.8, false, 22);
    lineSets.push(outline);

    blockGroup.add(body, sprue, holder, bur);
    turntable.add(blockGroup, outline.group);
    block = {
      group: blockGroup,
      body,
      sprue,
      holder,
      bur,
      outline,
      outlineSweep,
      solids: [chalk, milled, metal],
      burMaterials: [burShank, burTip],
    };
  }

  const object = new Group();
  object.name = 'crown-rig';
  object.add(turntable, keyLight);

  const show = (o: Object3D, visible: boolean) => {
    if (o.visible !== visible) o.visible = visible;
  };

  const apply = (pose: CrownPose) => {
    turntable.rotation.y = pose.turnY;

    // Crown.
    const c = pose.crown;
    crownGroup.position.y = c.y;
    setCrownFinish(crownMaterial, c.shade, c.glaze, c.mill);
    crownMaterial.uniforms.uDesign.value = c.design;
    crownMaterial.uniforms.uSeat.value = c.seat;
    crownMaterial.uniforms.uFillY.value = c.fillY;
    const seeThrough = c.opacity < 0.999 || c.fillY < 1.5;
    setOpacity(crownMaterial.material, seeThrough ? Math.min(c.opacity, 0.9985) : 1);
    show(crown, c.opacity > 0.002);
    show(crownDepth, seeThrough && c.opacity > 0.002);

    if (wire) {
      wire.sweep.uOpacity.value = pose.wire.opacity;
      wire.sweep.uFront.value = pose.wire.revealY;
      show(wire.back.group, pose.wire.opacity > 0.002);
      show(wire.front.group, pose.wire.opacity > 0.002);
    }
    if (scan) {
      const s = pose.scan;
      scan.sweepPoints.uFront.value = s.points;
      scan.sweepPoints.uOpacity.value = s.opacity;
      scan.sweepPoints.uFocus.value = s.focus;
      scan.sweepMesh.uFront.value = s.mesh;
      scan.sweepMesh.uOpacity.value = s.opacity;
      scan.sweepMesh.uFocus.value = s.focus;
      show(scan.group, s.opacity > 0.002 && s.points > 0.01);
      // Once the body of the scan is complete the points only colour it: they
      // add no coverage of their own, which keeps the frames' alpha plane smooth.
      setPaintOnSurface(scan.points, s.mesh >= 1.74);
    }
    if (model) {
      const o = pose.model.opacity;
      setOpacity(model.material.material, o);
      model.material.uniforms.uSeat.value = c.seat;
      show(model.group, o > 0.002);
      for (const twin of model.twins) show(twin, o < 0.999);
    }
    if (block) {
      const b = pose.block;
      for (const material of block.solids) setOpacity(material, b.opacity);
      show(block.group, b.opacity > 0.002 || b.bur > 0.002);
      show(block.body, b.opacity > 0.002);
      show(block.sprue, b.opacity > 0.002);
      show(block.holder, b.opacity > 0.002);
      block.body.scale.set(BLOCK.maxX - b.faceX, BLOCK.maxY - BLOCK.minY, BLOCK.halfZ * 2);
      block.body.position.x = BLOCK.maxX + b.releaseX;
      block.sprue.position.x = 0.4 + (BLOCK.stubX + 0.02 - 0.4) / 2 + b.releaseX;
      block.holder.position.x = b.releaseX;
      for (const material of block.burMaterials) setOpacity(material, b.bur);
      show(block.bur, b.bur > 0.002);
      block.bur.position.set(b.faceX - 0.04, 0, b.burZ);
      block.outlineSweep.uOpacity.value = b.outline;
      show(block.outline.group, b.outline > 0.002);
    }
  };

  return {
    object,
    turntable,
    crown,
    keyLight,
    triangleCount,
    apply,
    setLightDrift: (scene, radians) => {
      const [x, y, z] = KEY_LIGHT.position;
      const cos = Math.cos(radians);
      const sin = Math.sin(radians);
      keyPosition.set(x * cos + z * sin, y, -x * sin + z * cos);
      keyLight.position.copy(keyPosition);
      keyLight.lookAt(0, 0, 0);
      scene.environmentRotation.set(0, radians, 0);
    },
    setResolution: (width, height, lineWidth) => {
      const n = Math.max(1, Math.min(MAX_LINE_WIDTH, Math.round(lineWidth)));
      for (const set of lineSets) {
        set.group.children.forEach((child, i) => {
          const ix = i % MAX_LINE_WIDTH;
          const iy = Math.floor(i / MAX_LINE_WIDTH);
          child.visible = ix < n && iy < n;
          // One pixel is 2 / size in clip space.
          set.offsets[i].set(((ix - (n - 1) / 2) * 2) / width, ((iy - (n - 1) / 2) * 2) / height);
        });
      }
      if (scan) scan.points.uniforms.uSize.value = (height / 900) * 2.3;
    },
    dispose: () => {
      for (const set of lineSets) for (const material of set.materials) material.dispose();
      for (const item of disposables) item.dispose();
    },
  };
}

/** Use the baked studio as the scene's only environment. No background: the canvas stays transparent. */
export function applyStudioEnvironment(scene: Scene, texture: Texture): void {
  scene.environment = texture;
  scene.environmentIntensity = STUDIO.environmentIntensity;
  scene.background = null;
}

/** ACES Filmic, exposure 1.0, sRGB output, transparent clear. */
export function configureCrownRenderer(renderer: WebGLRenderer): void {
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
}

/** Put the camera on its fixed bearing. No orbit, no roll. */
export function placeCrownCamera(camera: PerspectiveCamera, distance: number, target: readonly [number, number, number]): void {
  const az = (CAMERA.azimuthDeg * Math.PI) / 180;
  const el = (CAMERA.elevationDeg * Math.PI) / 180;
  camera.position.set(
    target[0] + Math.sin(az) * Math.cos(el) * distance,
    target[1] + Math.sin(el) * distance,
    target[2] + Math.cos(az) * Math.cos(el) * distance,
  );
  camera.up.set(0, 1, 0);
  camera.lookAt(target[0], target[1], target[2]);
  camera.updateMatrixWorld();
}

export function createCrownCamera(aspect: number): PerspectiveCamera {
  const camera = new PerspectiveCamera(CAMERA.fov, aspect, CAMERA.near, CAMERA.far);
  applyCrownPose(null, camera, 0);
  return camera;
}

/**
 * Pose the rig and the camera for a story progress value (0 = the hero's
 * finished crown, 1 = seated on the model). `stripAspect` is the part of the
 * frame the object may use, as width / height (see STRIP). Returns the pose.
 */
export function applyCrownPose(
  rig: CrownRig | null,
  camera: PerspectiveCamera,
  progress: number,
  stripAspect: number = STRIP.desktop,
): CrownPose {
  const pose = getCrownPose(progress);
  rig?.apply(pose);
  // The target is given on the turntable, so it turns with the objects.
  const cos = Math.cos(pose.turnY);
  const sin = Math.sin(pose.turnY);
  placeCrownCamera(camera, distanceForView(pose.view, stripAspect), [pose.targetX * cos, pose.targetY, -pose.targetX * sin]);
  return pose;
}
