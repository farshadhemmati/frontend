import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from '@app/components/header/header.component';
import { CustomCellDirective } from '@app/components/table/directives/custom-cell.directive.ts/custom-cell.directive';
import { TableComponent } from '@app/components/table/table.component';
import { ExperimentData } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { TableData } from '@app/models/table.model';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { AppStateService } from '@app/state-management/app-state.service';
import { Observable, of } from 'rxjs';
import { ObjectsInHandChartComponent } from './components/objects-in-hand-chart/objects-in-hand-chart.component';
import { SuccessesAndErrorsChartComponent } from './components/successes-and-errors-chart/successes-and-errors-chart.component';
import { TotalTimePerObjectChartComponent } from './components/total-time-per-object-chart/total-time-per-object-chart.component';

@Component({
  selector: 'app-experiment-details',
  imports: [
    MatIconModule,
    AsyncPipe,
    CustomCellDirective,
    TableComponent,
    HeaderComponent,
    ObjectsInHandChartComponent,
    TotalTimePerObjectChartComponent,
    SuccessesAndErrorsChartComponent,
  ],
  templateUrl: './experiment-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperimentDetailsComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);
  private readonly appStateService = inject(AppStateService);

  protected readonly experimentID =
    this.appStateService.getValue('selectedExperiment');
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
