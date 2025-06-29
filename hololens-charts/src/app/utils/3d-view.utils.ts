import { ExperimentObject } from '@app/models/experiment-object.model';
import * as THREE from 'three';

export const createObject = (
  newObject: ExperimentObject,
  index: number,
): THREE.Group => {
  const { initialPosition, initialRotation, color, name } = newObject;
  const objectGroup = new THREE.Group();

  const objectGeometry = new THREE.BoxGeometry(8, 8, 8);
  const objectMaterial = new THREE.MeshLambertMaterial({ color });
  const object = new THREE.Mesh(objectGeometry, objectMaterial);

  object.castShadow = true;
  object.receiveShadow = true;

  const textLabel = createTextLabel(name);
  textLabel.position.set(8, 6, 0);

  objectGroup.add(object);
  objectGroup.add(textLabel);

  const { x, y, z } = initialPosition;
  const { pitch, yaw, roll } = initialRotation;
  objectGroup.rotation.set(pitch, yaw, roll);
  objectGroup.position.set(x, y, z);
  objectGroup.name = name;

  objectGroup.userData = {
    objectIndex: index,
    originalPosition: initialPosition,
    originalRotation: initialRotation,
  };

  return objectGroup;
};

// Función auxiliar para crear labels de texto
export const createTextLabel = (text: string): THREE.Sprite => {
  // Crear canvas para renderizar el texto
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d')!;

  // Configurar canvas
  canvas.width = 400;
  canvas.height = 64;

  // Configurar estilo del texto
  context.fillStyle = 'rgba(255, 255, 255, 0.9)'; // Fondo semi-transparente
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = 'rgba(0, 0, 0, 0.3)'; // Borde sutil
  context.lineWidth = 2;
  context.strokeRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = '#000000'; // Color del texto
  context.font = 'bold 48px Segoe, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';

  // Dibujar el texto
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  // Crear textura desde el canvas
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  // Crear material y sprite
  const spriteMaterial = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.1,
    depthTest: false,
    depthWrite: false,
  });

  const sprite = new THREE.Sprite(spriteMaterial);

  // Escalar el sprite para que tenga un tamaño apropiado
  const scale = 8; // Ajusta según tus necesidades
  sprite.scale.set(scale * 2.5, scale * 0.5, 1); // Ancho x Alto

  return sprite;
};
