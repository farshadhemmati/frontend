import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import { ChartResizePatchDirective } from '@app/directives/resize-chart.directive';
import { TimelineSerie } from '@app/models/chart.model';
import { ExperimentInfo } from '@app/models/experiment.model';
import { Nullable } from '@app/models/nullable.model';
import { ExperimentApiFacadeService } from '@app/services/api/experiment-api-facade.service';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Observable, of } from 'rxjs';
import { CHART_OPTIONS } from './objects-in-hand-chart.config';

@Component({
  selector: 'app-objects-in-hand-chart',
  imports: [NgApexchartsModule, AsyncPipe, ChartResizePatchDirective],
  templateUrl: './objects-in-hand-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ObjectsInHandChartComponent {
  private readonly experimentApiService = inject(ExperimentApiFacadeService);

  protected readonly chartOptions = CHART_OPTIONS;
  protected handObjectTimeline$ = computed(() =>
    this.populateHandObjectTimeline$(),
  );
  experimentID = input<Nullable<ExperimentInfo['id']>>(null);

  private populateHandObjectTimeline$(): Observable<Nullable<TimelineSerie>> {
    const experimentID = this.experimentID();
    if (!experimentID) return of(null);

    return this.experimentApiService.getHandObjectTimeline(experimentID);
  }
}
