import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CustomCellDirective } from '@app/components/table/directives/custom-cell.directive.ts/custom-cell.directive';
import { TableComponent } from '@app/components/table/table.component';
import { ExperimentData } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { TableData } from '@app/models/table.model';
import { ExperimentApiFacadeService } from '@app/services/experiment-api-facade.service';
import { AppStateService } from '@app/state-management/app-state.service';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-experiment-details',
  imports: [
    MatIconModule,
    MatButtonModule,
    AsyncPipe,
    CustomCellDirective,
    TableComponent,
  ],
  templateUrl: './experiment-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperimentDetailsComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);
  private readonly appStateService = inject(AppStateService);

  protected experimentInfo$ = this.populateExperimentInfo$();

  private populateExperimentInfo$(): Observable<
    Nullable<TableData<ExperimentData>>
  > {
    const selectedExperiment =
      this.appStateService.getValue('selectedExperiment')();
    if (!selectedExperiment) return of(null);

    return this.experimentApiService
      .getSingleExperimentTableInfo(selectedExperiment)
      .pipe(takeUntilDestroyed());
  }
}
