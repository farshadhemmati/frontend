import { Routes } from '@angular/router';

export const UPLOAD_EXPERIMENT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./upload-experiment.component').then(
        (m) => m.UploadExperimentComponent,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

export default UPLOAD_EXPERIMENT_ROUTES;
