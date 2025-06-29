import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { HistogramSerie } from '@app/models/chart.model';
import { ExperimentInfo } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Observable, of, tap } from 'rxjs';
import { CHART_OPTIONS } from './total-time-per-object-chart.config';

const prueba = [
  {
    name: 'Sección 1',
    data: [
      { x: 0, y: 10 },
      { x: 1, y: 20 },
      { x: 2, y: 30 },
      { x: 3, y: 25 }, // Punto de transición
    ],
    color: '#FF4560',
  },
  {
    name: 'Sección 2',
    data: [
      { x: 2, y: 30 }, // Repetir punto de transición
      { x: 3, y: 25 },
      { x: 4, y: 40 },
      { x: 5, y: 50 },
    ],
    color: '#00E396',
  },
];

@Component({
  selector: 'app-total-time-per-object-chart',
  imports: [NgApexchartsModule, AsyncPipe],
  templateUrl: './total-time-per-object-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TotalTimePerObjectChartComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);

  protected prueba = prueba;
  protected readonly chartOptions = {
    ...CHART_OPTIONS,
    chart: { ...CHART_OPTIONS.chart, type: 'line' } as const,
  };
  protected totalItemsPerObject$ = computed(() =>
    this.populateTotalItemsPerObject$(),
  );
  experimentID = input<Nullable<ExperimentInfo['id']>>(null);

  private populateTotalItemsPerObject$(): Observable<Nullable<HistogramSerie>> {
    const experimentID = this.experimentID();
    if (!experimentID) return of(null);

    return this.experimentApiService
      .getTotalTimePerObject(experimentID)
      .pipe(tap((data) => console.log(data)));
  }
}
