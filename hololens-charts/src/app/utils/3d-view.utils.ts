import { ExperimentObject } from '@app/models/experiment-object.model';
import * as THREE from 'three';

export const createObject = (
  newObject: ExperimentObject,
  index: number,
): THREE.Mesh => {
  const { initialPosition, initialRotation, color, name } = newObject;
  const objectGeometry = new THREE.BoxGeometry(8, 8, 8); // 8cm x 8cm x 8cm

  const objectMaterial = new THREE.MeshLambertMaterial({ color });
  const object = new THREE.Mesh(objectGeometry, objectMaterial);

  // NO escalar posición - usar coordenadas reales
  const { x, y, z } = initialPosition;
  const { pitch, yaw, roll } = initialRotation;
  object.rotation.set(pitch, yaw, roll);
  object.position.set(x, y, z);
  object.name = name;

  object.userData = {
    objectIndex: index,
    originalPosition: initialPosition,
    originalRotation: initialRotation,
  };

  return object;
};
