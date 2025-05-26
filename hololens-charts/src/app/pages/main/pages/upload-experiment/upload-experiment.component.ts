import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputFileComponent } from '@app/components/input-file/input-file.component';
import { Nullable } from '@app/models/nullable.model';
import { ExperimentApiService } from '@app/services/experiment-api.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-upload-experiment',
  imports: [FormsModule, InputFileComponent],
  templateUrl: './upload-experiment.component.html',
})
export class UploadExperimentComponent {
  private readonly dataApiService = inject(ExperimentApiService);

  protected selectedFiles = signal<Nullable<FileList>>(null);
  protected isLoading = signal(false);

  protected uploadExperiment(selectedFiles: Nullable<FileList>): void {
    if (!selectedFiles?.length) return;

    this.isLoading.set(true);
    this.dataApiService
      .uploadCsvData(selectedFiles[0])
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe();
  }
}
