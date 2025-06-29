export const CHART_CONFIG = {
  chart: {
    height: 300,
    zoom: { allowMouseWheelZoom: false },
    toolbar: { show: true },
  },
} as const satisfies { chart: ApexChart };
