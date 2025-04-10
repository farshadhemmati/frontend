import { Routes } from '@angular/router';

export const EXPERIMENT_DETAILS_ROUTES: Routes = [
  {
    title: 'Experiment Details',
    path: '',
    loadComponent: () =>
      import('./experiment-details.component').then(
        (m) => m.ExperimentDetailsComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

export default EXPERIMENT_DETAILS_ROUTES;
