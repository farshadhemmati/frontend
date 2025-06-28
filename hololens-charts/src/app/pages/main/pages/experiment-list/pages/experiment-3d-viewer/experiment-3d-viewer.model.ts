import { ExperimentViewData } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';

export interface FrameInfo {
  index: number;
  currentFrame: Nullable<ExperimentViewData>;
  nextFrame: Nullable<ExperimentViewData>;
  t: number;
}
