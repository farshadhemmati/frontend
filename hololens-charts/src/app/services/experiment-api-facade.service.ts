import { Injectable } from '@angular/core';
import { ExperimentData, ExperimentInfo } from '@app/models/experiment.model';
import { TableData } from '@app/models/table.model';
import { map, Observable } from 'rxjs';
import { ExperimentApiService } from './experiment-api.service';

const columns: (keyof ExperimentInfo)[] = [
  'fileName',
  'totalTime',
  'totalObjectsPut',
  'totalErrors',
];

const experimentIDTableColumns: (keyof ExperimentData)[] = [
  'rightHandObject',
  'leftHandObject',
  'rightHandPos',
  'leftHandPos',
  'headPos',
  'eyeTrackerPos',
  'eyeTrackerDir',
  'rightHandRot',
  'leftHandRot',
  'headRot',
  'objectPut',
  'totalErrors',
  'time',
];

@Injectable({
  providedIn: 'root',
})
export class ExperimentApiFacadeService extends ExperimentApiService {
  getExperimentsTableInfo(): Observable<TableData<ExperimentInfo>> {
    return this.getExperimentsInfo().pipe(
      map((experiments) => ({
        headers: columns,
        rows: experiments,
        length: experiments.length,
      })),
    );
  }

  getSingleExperimentTableInfo(
    id: ExperimentInfo['id'],
  ): Observable<TableData<ExperimentData>> {
    return this.getExperimentById(id).pipe(
      map(({ experimentData }) => ({
        headers: experimentIDTableColumns,
        rows: experimentData,
        length: experimentData.length,
      })),
    );
  }

  getExperimentData(
    experimentID: ExperimentInfo['id'],
  ): Observable<ExperimentData[]> {
    return this.getExperimentById(experimentID).pipe(
      map(({ experimentData }) => experimentData),
    );
  }
}
