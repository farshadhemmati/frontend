import { Injectable } from '@angular/core';
import {
  ExperimentData,
  ExperimentInfo,
  MeasurementType,
} from '@app/models/experiment.model';
import { TableData } from '@app/models/table.model';
import { map, Observable, tap } from 'rxjs';
import { ExperimentApiService } from './experiment-api.service';

const columns: (keyof ExperimentInfo)[] = [
  'fileName',
  'totalTime',
  'totalObjectsPut',
  'totalErrors',
];

const experimentIDTableColumns = Object.values(MeasurementType);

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
      tap((data) => console.log(data)),
      map(({ experimentData }) => ({
        headers: experimentIDTableColumns,
        rows: experimentData,
        length: experimentData.length,
      })),
    );
  }
}
