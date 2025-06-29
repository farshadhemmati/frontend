const appRoute = 'http://localhost:3000/api';

const experimentsUrl = `${appRoute}/experiments`;

const experimentIdUrl = (id: number): string => `${experimentsUrl}/${id}`;

export const API_ROUTES = {
  experiments: {
    info: experimentsUrl,
    upload: `${experimentsUrl}/upload`,
    id: {
      root: (id: number): string => experimentIdUrl(id),
      delete: (id: number): string => experimentIdUrl(id),
      view: (id: number): string => `${experimentIdUrl(id)}/view`,
      totalTimePerObject: (id: number): string =>
        `${experimentIdUrl(id)}/total-time-per-object`,
      handObjectTimeline: (id: number): string =>
        `${experimentIdUrl(id)}/hand-object-timeline`,
      successesErrors: (id: number): string =>
        `${experimentIdUrl(id)}/successes-errors`,
    },
  },
};
