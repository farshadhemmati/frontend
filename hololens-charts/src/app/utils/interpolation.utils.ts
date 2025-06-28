import { PYRCoords, XYZCoords } from '@app/models/coords.model';
import * as THREE from 'three';
import { lerp } from 'three/src/math/MathUtils';
import { lerpAngle } from './math.utils';

export const interpolateRotation = (
  currentRot: PYRCoords,
  targetRot: PYRCoords,
  t: number,
): PYRCoords => {
  return {
    pitch: lerpAngle(currentRot.pitch, targetRot.pitch, t),
    yaw: lerpAngle(currentRot.yaw, targetRot.yaw, t),
    roll: lerpAngle(currentRot.roll, targetRot.roll, t),
  };
};

export const interpolatePosition = (
  currentPos: THREE.Vector3 | XYZCoords,
  targetPos: THREE.Vector3 | XYZCoords,
  t: number,
): XYZCoords => {
  return {
    x: lerp(currentPos.x, targetPos.x, t),
    y: lerp(currentPos.y, targetPos.y, t),
    z: lerp(currentPos.z, targetPos.z, t),
  };
};
