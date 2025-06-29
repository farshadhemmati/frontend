import {
  AfterViewInit,
  Directive,
  inject,
  OnDestroy,
  OutputRefSubscription,
} from '@angular/core';
import { ChartComponent } from 'ng-apexcharts';

@Directive({
  selector: 'apx-chart, [appResizeChart]',
})
export class ChartResizePatchDirective implements AfterViewInit, OnDestroy {
  private readonly apexChart = inject(ChartComponent);
  private subscription?: OutputRefSubscription;

  ngAfterViewInit(): void {
    this.subscription = this.apexChart.chartReady.subscribe(() => {
      setTimeout(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const chartInstance = this.apexChart.chartInstance() as any;
        chartInstance.w.globals.resized = true;
        chartInstance.w.globals.dataChanged = false;
        chartInstance.ctx.update();
      }, 150);
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.subscription = undefined;
  }
}
