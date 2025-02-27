enum MeasurementType {
  Time = 'Time',
  RightHandObject = 'RightHandObject',
  LeftHandObject = 'LeftHandObject',
  RightHandPos = 'RightHandPos',
  RightHandRot = 'RightHandRot',
  LeftHandPos = 'LeftHandPos',
  LeftHandRot = 'LeftHandRot',
  HeadPos = 'HeadPos',
  HeadRot = 'HeadRot',
  ObjectPut = 'ObjectPut',
  TotalErrors = 'TotalErrors',
  EyeTrackerPos = 'EyeTrackerPos',
  EyeTrackerDir = 'EyeTrackerDir',
}

interface CsvTableData {
  headers: MeasurementType[];
  rows: string[][];
  length: number;
}

// Response from the server
export type CsvTableDataResponse = CsvTableData;
