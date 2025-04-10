import { Routes } from '@angular/router';

export const MAIN_ROUTES: Routes = [
  {
    title: 'Home',
    path: 'home',
    loadComponent: () =>
      import('./main.component').then((m) => m.MainComponent),
    children: [
      {
        title: 'Experiment Data',
        path: 'experiment-data',
        loadChildren: () =>
          import('./pages/experiment-data/experiment-data.routes'),
      },
      {
        title: 'Upload Experiment',
        path: 'upload-experiment',
        loadChildren: () =>
          import('./pages/upload-experiment/upload-experiment.routes'),
      },
      {
        path: '**',
        redirectTo: 'experiment-data',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export default MAIN_ROUTES;
