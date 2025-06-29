interface ChartSerie<T> {
  data: T[];
  name: string;
  type: 'line' | 'bar' | 'area' | 'scatter';
}

export interface HistogramSerie {
  data: ChartSerie<{ x: string; y: number }>;
  colors: string[];
}
