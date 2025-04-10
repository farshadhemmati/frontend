import { TableData } from './table.model';

export enum MeasurementType {
  Time = 'time',
  RightHandObject = 'rightHandObject',
  LeftHandObject = 'leftHandObject',
  RightHandPos = 'rightHandPos',
  RightHandRot = 'rightHandRot',
  LeftHandPos = 'leftHandPos',
  LeftHandRot = 'leftHandRot',
  HeadPos = 'headPos',
  HeadRot = 'headRot',
  ObjectPut = 'objectPut',
  TotalErrors = 'totalErrors',
  EyeTrackerPos = 'eyeTrackerPos',
  EyeTrackerDir = 'eyeTrackerDir',
}

export interface ExperimentInfo {
  id: number;
  fileName: string;
  totalTime: number;
  totalObjectsPut: number;
  totalErrors: number;
  createdAt: string;
  updatedAt: string;
}

interface ExperimentMeasurements {
  [MeasurementType.RightHandObject]: string;
  [MeasurementType.LeftHandObject]: string;
  [MeasurementType.RightHandPos]: string;
  [MeasurementType.LeftHandPos]: string;
  [MeasurementType.HeadPos]: string;
  [MeasurementType.EyeTrackerPos]: string;
  [MeasurementType.EyeTrackerDir]: string;
  [MeasurementType.RightHandRot]: string;
  [MeasurementType.LeftHandRot]: string;
  [MeasurementType.HeadRot]: string;
  [MeasurementType.ObjectPut]: number;
  [MeasurementType.TotalErrors]: number;
  [MeasurementType.Time]: string;
}

export interface ExperimentData extends ExperimentMeasurements {
  id: ExperimentInfo['id'];
  createdAt: ExperimentInfo['createdAt'];
  updatedAt: ExperimentInfo['updatedAt'];
}

export interface ExperimentExtendedInfo {
  id: ExperimentInfo['id'];
  fileName: ExperimentInfo['fileName'];
  createdAt: ExperimentInfo['createdAt'];
  updatedAt: ExperimentInfo['updatedAt'];
  experimentData: ExperimentData[];
}

interface CsvUploadResponse {
  message: string;
  file_id: number;
  rowCount: number;
}

type CsvTableData = TableData<string>;

// Response from the server
export type ExperimentInfoGetResponse = ExperimentInfo[];
export type CsvTableDataResponse = CsvTableData;
export type CsvUploadPostResponse = CsvUploadResponse;
export type ExperimentExtendedInfoResponse = ExperimentExtendedInfo;
