const appRoute = 'http://localhost:3000/api';

const experimentsUrl = `${appRoute}/experiments`;

const experimentIdUrl = (id: number) => `${experimentsUrl}/${id}`;

export const API_ROUTES = {
  experiments: {
    info: experimentsUrl,
    upload: `${experimentsUrl}/upload`,
    id: {
      get: (id: number) => experimentIdUrl(id),
      delete: (id: number) => experimentIdUrl(id),
    },
  },
};
