import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_ROUTES } from '@app/constants/api-routes';
import {
  HistogramSerie,
  SuccessesAndErrors,
  TimelineSerie,
} from '@app/models/chart.model';
import {
  CsvUploadPostResponse,
  ExperimentExtendedInfoGetResponse,
  ExperimentInfo,
  ExperimentInfoGetResponse,
  ExperimentViewInfoGetResponse,
} from '@app/models/experiment.model';
import { Observable, tap } from 'rxjs';
import { SnackbarService } from '../snackbar.service';

@Injectable({
  providedIn: 'root',
})
export class ExperimentApiService {
  private readonly snackbarService = inject(SnackbarService);
  protected readonly http = inject(HttpClient);

  getExperimentById(
    id: ExperimentInfo['id'],
  ): Observable<ExperimentExtendedInfoGetResponse> {
    return this.http.get<ExperimentExtendedInfoGetResponse>(
      API_ROUTES.experiments.id.root(id),
    );
  }

  getExperimentsInfo(): Observable<ExperimentInfoGetResponse> {
    return this.http.get<ExperimentInfoGetResponse>(
      API_ROUTES.experiments.info,
    );
  }

  getExperimentViewInfo(
    id: ExperimentInfo['id'],
  ): Observable<ExperimentViewInfoGetResponse> {
    return this.http.get<ExperimentViewInfoGetResponse>(
      API_ROUTES.experiments.id.view(id),
    );
  }

  getTotalTimePerObject(id: ExperimentInfo['id']): Observable<HistogramSerie> {
    return this.http.get<HistogramSerie>(
      API_ROUTES.experiments.id.totalTimePerObject(id),
    );
  }

  getHandObjectTimeline(id: ExperimentInfo['id']): Observable<TimelineSerie> {
    return this.http.get<TimelineSerie>(
      API_ROUTES.experiments.id.handObjectTimeline(id),
    );
  }

  getSuccessesAndErrors(
    id: ExperimentInfo['id'],
  ): Observable<SuccessesAndErrors> {
    return this.http.get<SuccessesAndErrors>(
      API_ROUTES.experiments.id.successesErrors(id),
    );
  }

  uploadCsvData(file: File): Observable<CsvUploadPostResponse> {
    const formData = new FormData();
    formData.append('csvFile', file);

    return this.http
      .post<CsvUploadPostResponse>(API_ROUTES.experiments.upload, formData)
      .pipe(
        tap(() =>
          this.snackbarService.showMessage({
            message: '¡Datos subidos correctamente!',
          }),
        ),
      );
  }
}
