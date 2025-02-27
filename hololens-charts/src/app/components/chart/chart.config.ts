import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexPlotOptions,
  ApexXAxis,
  ApexYAxis,
} from 'ng-apexcharts';

export interface ChartOptions {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  yaxis: ApexYAxis;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
}

export const defaultChartOptions: ChartOptions = {
  series: [{ name: 'serie', data: [44, 55, 13, 43] }],
  chart: {
    type: 'bar',
    height: 300,
    zoom: {
      allowMouseWheelZoom: false,
    },
  },
  xaxis: {
    type: 'category',
    title: {
      text: 'NOTE_NUMBER',
    },
  },
  yaxis: {
    labels: {
      // In current condition Y formatter is applied both to X and Y axis, nevertheless the interface is forcing to use val type number or any.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      formatter: (val: any) => {
        if (!val) return '';
        if (typeof val === 'string') {
          const formattedVal = val.substring(0, val.lastIndexOf('@'));
          return formattedVal;
        }
        return val;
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
};
