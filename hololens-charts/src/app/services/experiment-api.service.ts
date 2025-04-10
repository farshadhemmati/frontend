import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { API_ROUTES } from '@app/constants/api-routes';
import {
  CsvUploadPostResponse,
  ExperimentExtendedInfoResponse,
  ExperimentInfo,
  ExperimentInfoGetResponse,
} from '@app/models/experiment.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ExperimentApiService {
  protected readonly http = inject(HttpClient);

  getExperimentById(
    id: ExperimentInfo['id'],
  ): Observable<ExperimentExtendedInfoResponse> {
    return this.http.get<ExperimentExtendedInfoResponse>(
      API_ROUTES.experiments.id.get(id),
    );
  }

  getExperimentsInfo(): Observable<ExperimentInfoGetResponse> {
    return this.http.get<ExperimentInfoGetResponse>(
      API_ROUTES.experiments.info,
    );
  }

  uploadCsvData(file: File): Observable<CsvUploadPostResponse> {
    const formData = new FormData();
    formData.append('csvFile', file);

    return this.http.post<CsvUploadPostResponse>(
      API_ROUTES.experiments.upload,
      formData,
    );
  }
}
