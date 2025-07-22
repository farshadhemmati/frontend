import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '@app/components/header/header.component';
import { InputFileComponent } from '@app/components/input-file/input-file.component';
import { Nullable } from '@app/models/nullable.model';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-upload-experiment',
  imports: [FormsModule, HeaderComponent, InputFileComponent],
  templateUrl: './upload-experiment.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploadExperimentComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);

  protected selectedFiles = signal<Nullable<FileList>>(null);
  protected isLoading = signal(false);

  protected uploadExperiment(selectedFiles: Nullable<FileList>): void {
    if (!selectedFiles?.length) return;

    this.isLoading.set(true);
    this.experimentApiService
      .uploadCsvData(selectedFiles[0])
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe();
  }
}
