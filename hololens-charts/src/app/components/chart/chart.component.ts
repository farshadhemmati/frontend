import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ChartOptions, defaultChartOptions } from './chart.config';

@Component({
  selector: 'app-chart',
  imports: [NgApexchartsModule],
  templateUrl: './chart.component.html',
})
export class ChartComponent {
  chartOptions: ChartOptions = defaultChartOptions;
}
