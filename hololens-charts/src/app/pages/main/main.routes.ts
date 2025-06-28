import { Routes } from '@angular/router';

export const MAIN_ROUTES: Routes = [
  {
    title: 'Home',
    path: 'home',
    loadComponent: () =>
      import('./main.component').then((m) => m.MainComponent),
    children: [
      {
        title: 'Experiment List',
        path: 'experiment-list',
        loadChildren: () =>
          import('./pages/experiment-list/experiment-list.routes'),
      },
      {
        path: '**',
        redirectTo: 'experiment-list',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

export default MAIN_ROUTES;
