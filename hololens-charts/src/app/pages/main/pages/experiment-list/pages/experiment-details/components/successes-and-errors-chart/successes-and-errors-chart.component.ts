import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { ChartResizePatchDirective } from '@app/directives/resize-chart.directive';
import { SuccessesAndErrors } from '@app/models/chart.model';
import { ExperimentInfo } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Observable, of } from 'rxjs';
import { CHART_OPTIONS } from './successes-and-errors-chart.config';

@Component({
  selector: 'app-successes-and-errors-chart',
  imports: [NgApexchartsModule, AsyncPipe, ChartResizePatchDirective],
  templateUrl: './successes-and-errors-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuccessesAndErrorsChartComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);

  protected readonly chartOptions = CHART_OPTIONS;
  protected successesAndErrors$ = computed(() =>
    this.populateSuccessesAndErrors$(),
  );
  experimentID = input<Nullable<ExperimentInfo['id']>>(null);

  private populateSuccessesAndErrors$(): Observable<
    Nullable<SuccessesAndErrors>
  > {
    const experimentID = this.experimentID();
    if (!experimentID) return of(null);

    return this.experimentApiService.getSuccessesAndErrors(experimentID);
  }
}
