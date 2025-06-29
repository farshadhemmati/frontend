import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { ChartResizePatchDirective } from '@app/directives/resize-chart.directive';
import { HistogramSerie } from '@app/models/chart.model';
import { ExperimentInfo } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Observable, of } from 'rxjs';
import { CHART_OPTIONS } from './total-time-per-object-chart.config';

@Component({
  selector: 'app-total-time-per-object-chart',
  imports: [NgApexchartsModule, AsyncPipe, ChartResizePatchDirective],
  templateUrl: './total-time-per-object-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TotalTimePerObjectChartComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);

  protected readonly chartOptions = CHART_OPTIONS;
  protected totalItemsPerObject$ = computed(() =>
    this.populateTotalItemsPerObject$(),
  );
  experimentID = input<Nullable<ExperimentInfo['id']>>(null);

  private populateTotalItemsPerObject$(): Observable<Nullable<HistogramSerie>> {
    const experimentID = this.experimentID();
    if (!experimentID) return of(null);

    return this.experimentApiService.getTotalTimePerObject(experimentID);
  }
}
