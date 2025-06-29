import { PYRCoords, XYZCoords } from './coords.model';
import { ExperimentObject } from './experiment-object.model';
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

interface ExperimentExtendedInfo {
  id: ExperimentInfo['id'];
  fileName: ExperimentInfo['fileName'];
  createdAt: ExperimentInfo['createdAt'];
  updatedAt: ExperimentInfo['updatedAt'];
  experimentData: ExperimentData[];
}

export interface ExperimentViewInfo {
  id: ExperimentInfo['id'];
  fileName: ExperimentInfo['fileName'];
  totalTime: number;
  objects: ExperimentObject[];
  experimentData: ExperimentViewData[];
}

export interface ExperimentData {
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

export interface ExperimentViewData
  extends Pick<ExperimentData, 'time' | 'objectPut' | 'totalErrors'> {
  millisecond: number;
  rightHandObject: Nullable<string>;
  leftHandObject: Nullable<string>;
  rightHandPos: XYZCoords;
  rightHandObjectPos: Nullable<XYZCoords>;
  leftHandPos: XYZCoords;
  leftHandObjectPos: Nullable<XYZCoords>;
  headPos: XYZCoords;
  rightHandRot: PYRCoords;
  rightHandObjectRot: Nullable<PYRCoords>;
  leftHandRot: PYRCoords;
  leftHandObjectRot: Nullable<PYRCoords>;
  headRot: PYRCoords;
}

interface CsvUploadResponse {
  message: string;
  file_id: number;
  rowCount: number;
}

type CsvTableData = TableData<string>;

export interface ExperimentDetailsTable {
  fileName: ExperimentInfo['fileName'];
  tableData: TableData<ExperimentData>;
}

// Response from the server
export type ExperimentInfoGetResponse = ExperimentInfo[];
export type CsvTableDataGetResponse = CsvTableData;
export type CsvUploadPostResponse = CsvUploadResponse;
export type ExperimentExtendedInfoGetResponse = ExperimentExtendedInfo;
export type ExperimentViewInfoGetResponse = ExperimentViewInfo;
