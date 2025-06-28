import { PYRCoords, XYZCoords } from './coords.model';

export interface ExperimentObject {
  name: string;
  color: number;
  initialPosition: XYZCoords;
  initialRotation: PYRCoords;
}
