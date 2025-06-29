interface ChartSerie<T> {
  data: T[];
  name: string;
  type: 'line' | 'bar' | 'area' | 'scatter';
}

interface SerieWithColors<T> {
  data: ChartSerie<T>[];
  colors: string[];
}

export type HistogramSerie = SerieWithColors<{
  x: string;
  y: number;
}>;

export type TimelineSerie = SerieWithColors<{
  x: number;
  y: [number, number];
}>;
