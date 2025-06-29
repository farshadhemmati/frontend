interface ChartSerie<T> {
  data: T[];
  name: string;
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

export type SuccessesAndErrors = SerieWithColors<{
  x: number;
  y: number;
}>;
