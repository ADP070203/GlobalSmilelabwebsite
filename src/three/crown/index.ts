/**
 * "How a crown is made": the procedural scene behind the home page story.
 *
 *   const rig = createCrownRig({ quality: 'offline', scope: 'story' });
 *   scene.add(rig.object);
 *   configureCrownRenderer(renderer);
 *   const studio = createStudioEnvironment(renderer);
 *   applyStudioEnvironment(scene, studio.texture);
 *   const camera = createCrownCamera(width / height);
 *   applyCrownPose(rig, camera, progress, STRIP.desktop); // 0 = hero crown, 1 = seated
 */
export * from './constants';
export { STUDIO, createStudioEnvironment, createStudioEnvironmentScene, type StudioEnvironment } from './environment';
export { getCrownPose, distanceForView, type CrownPose } from './pose';
export {
  applyCrownPose,
  applyStudioEnvironment,
  configureCrownRenderer,
  createCrownCamera,
  createCrownRig,
  placeCrownCamera,
  type CrownRig,
  type CrownRigOptions,
} from './rig';
