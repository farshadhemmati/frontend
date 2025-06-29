import { CHART_CONFIG } from '@constants/chart';
import {
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexLegend,
  ApexPlotOptions,
  ApexTooltip,
  ApexXAxis,
} from 'ng-apexcharts';

export interface ChartOptions {
  chart: ApexChart;
  grid: ApexGrid;
  dataLabels: ApexDataLabels;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  plotOptions: ApexPlotOptions;
  tooltip: ApexTooltip;
  legend: ApexLegend;
}

export const CHART_OPTIONS: ChartOptions = {
  chart: {
    type: 'bar',
    height: CHART_CONFIG.chart.height,
    zoom: {
      allowMouseWheelZoom: CHART_CONFIG.chart.zoom.allowMouseWheelZoom,
    },
    toolbar: CHART_CONFIG.chart.toolbar,
  },
  xaxis: {
    type: 'category',
    categories: [],
  },
  yaxis: {
    labels: {
      formatter: (value: number) => {
        return `${value.toFixed(2)} s`;
      },
    },
  },
  plotOptions: {
    bar: {
      distributed: true,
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
  legend: {
    show: false,
  },
  tooltip: {
    enabled: true,
    shared: true,
    intersect: false,
  },
};
