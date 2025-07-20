import { Routes } from '@angular/router';

export const MAIN_ROUTES: Routes = [
  {
    title: 'Home',
    path: 'home',
    loadComponent: () =>
      import('./main.component').then((m) => m.MainComponent),
    children: [
      {
        title: 'Experiments',
        path: 'experiments',
        loadChildren: () =>
          import('./pages/experiment-list/experiment-list.routes'),
      },
      {
        path: '**',
        redirectTo: 'experiments',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export default MAIN_ROUTES;
