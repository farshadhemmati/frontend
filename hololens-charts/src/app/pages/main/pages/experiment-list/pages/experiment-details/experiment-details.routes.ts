import { Routes } from '@angular/router';

export const EXPERIMENT_DETAILS_ROUTES: Routes = [
  {
    title: 'Experiment Details',
    path: 'details',
    loadComponent: () =>
      import('./experiment-details.component').then(
        (m) => m.ExperimentDetailsComponent,
      ),
  },
  {
    path: '3d-viewer',
    loadComponent: () =>
      import('../experiment-3d-viewer/experiment-3d-viewer.component').then(
        (m) => m.Experiment3DViewerComponent,
      ),
  },
  {
    path: '**',
    redirectTo: 'details',
  },
];

export default EXPERIMENT_DETAILS_ROUTES;
