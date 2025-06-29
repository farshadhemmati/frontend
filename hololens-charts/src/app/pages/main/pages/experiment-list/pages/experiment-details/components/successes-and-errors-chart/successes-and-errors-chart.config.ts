import { CHART_CONFIG } from '@constants/chart';
import {
  ApexChart,
  ApexGrid,
  ApexLegend,
  ApexStroke,
  ApexXAxis,
} from 'ng-apexcharts';

export interface ChartOptions {
  chart: ApexChart;
  grid: ApexGrid;
  xaxis: ApexXAxis;
  legend: ApexLegend;
  stroke: ApexStroke;
}

export const CHART_OPTIONS: ChartOptions = {
  chart: {
    type: 'line',
    height: CHART_CONFIG.chart.height,
    zoom: {
      allowMouseWheelZoom: CHART_CONFIG.chart.zoom.allowMouseWheelZoom,
    },
    toolbar: CHART_CONFIG.chart.toolbar,
  },
  xaxis: {
    type: 'datetime',
    // tickAmount: Math.floor(maxValue / 25),
    labels: {
      formatter: (value: string) => {
        return value + ' s';
      },
    },
  },
  grid: {
    xaxis: {
      lines: {
        show: true,
      },
    },
    yaxis: {
      lines: {
        show: true,
      },
    },
  },
  stroke: { curve: 'straight' },
  legend: {
    position: 'bottom',
    horizontalAlign: 'center',
  },
};
