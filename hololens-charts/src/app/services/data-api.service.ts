import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CsvTableDataResponse } from '@app/models/experiment-data.model';
import { Observable } from 'rxjs';

const UPLOAD_URL = 'http://localhost:3000/api/csv/upload';

@Injectable({
  providedIn: 'root',
})
export class DataApiService {
  private readonly http = inject(HttpClient);

  uploadCsvData(file: File): Observable<CsvTableDataResponse> {
    const formData = new FormData();
    formData.append('csvFile', file);

    return this.http.post<CsvTableDataResponse>(UPLOAD_URL, formData);
  }
}
