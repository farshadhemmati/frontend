import { Nullable } from './nullable.model';
import { TableData } from './table.model';

export interface ExperimentInfo {
  id: number;
  fileName: string;
  totalTime: number;
  totalObjectsPut: number;
  totalErrors: number;
  createdAt: string;
  updatedAt: string;
}

export interface ExperimentData {
  id: ExperimentInfo['id'];
  createdAt: ExperimentInfo['createdAt'];
  updatedAt: ExperimentInfo['updatedAt'];
  rightHandObject: Nullable<string>;
  leftHandObject: Nullable<string>;
  rightHandPos: string;
  leftHandPos: string;
  headPos: string;
  eyeTrackerPos: string;
  eyeTrackerDir: string;
  rightHandRot: string;
  leftHandRot: string;
  headRot: string;
  objectPut: number;
  totalErrors: number;
  time: string;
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
