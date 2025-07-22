import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { HeaderComponent } from '@app/components/header/header.component';
import { CustomCellDirective } from '@app/components/table/directives/custom-cell.directive.ts/custom-cell.directive';
import { TableComponent } from '@app/components/table/table.component';
import { ExperimentDetailsTable } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { AppStateService } from '@app/state/app-state.service';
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
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly experimentID =
    this.appStateService.getValue('selectedExperiment');
  protected experimentInfo$ = this.populateExperimentInfo$();

  protected goBack(): void {
    this.router.navigate(['../..'], { relativeTo: this.route });
  }

  private populateExperimentInfo$(): Observable<
    Nullable<ExperimentDetailsTable>
  > {
    const selectedExperiment =
      this.appStateService.getValue('selectedExperiment')();
    if (!selectedExperiment) return of(null);

    return this.experimentApiService
      .getSingleExperimentTableInfo(selectedExperiment)
      .pipe(takeUntilDestroyed());
  }
}
