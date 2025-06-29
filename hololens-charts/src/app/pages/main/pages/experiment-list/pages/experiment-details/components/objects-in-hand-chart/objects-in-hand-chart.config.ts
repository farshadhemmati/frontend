import { CHART_CONFIG } from '@constants/chart';
import {
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexLegend,
  ApexPlotOptions,
  ApexXAxis,
} from 'ng-apexcharts';

export interface ChartOptions {
  chart: ApexChart;
  grid: ApexGrid;
  dataLabels: ApexDataLabels;
  xaxis: ApexXAxis;
  plotOptions: ApexPlotOptions;
  legend: ApexLegend;
  fill: ApexFill;
  stroke: ApexStroke;
}

export const CHART_OPTIONS: ChartOptions = {
  chart: {
    type: 'rangeBar',
    height: 200,
    zoom: {
      allowMouseWheelZoom: CHART_CONFIG.chart.zoom.allowMouseWheelZoom,
    },
    toolbar: CHART_CONFIG.chart.toolbar,
  },
  xaxis: {
    labels: {
      formatter: (value: string) => {
        return value + ' s';
      },
    },
  },
  plotOptions: {
    bar: {
      horizontal: true,
    },
  },
  dataLabels: {
    enabled: false,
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
  fill: {
    type: 'solid',
    opacity: 0.6,
  },
  stroke: { width: 1 },
  legend: {
    position: 'bottom',
    horizontalAlign: 'center',
  },
  // tooltip: {
  //   enabled: true,
  //   shared: true,
  //   intersect: false,
  // },
};
