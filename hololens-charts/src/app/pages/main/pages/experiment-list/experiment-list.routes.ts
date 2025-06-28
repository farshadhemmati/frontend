import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { AppStateService } from '@app/state-management/app-state.service';

const isExperimentSelectedGuard = (): boolean => {
  return !!inject(AppStateService).getValue('selectedExperiment')();
};

export const EXPERIMENT_DATA_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./experiment-list.component').then(
        (m) => m.ExperimentListComponent,
      ),
  },
  {
    title: 'Upload Experiment',
    path: 'upload-experiment',
    loadChildren: () =>
      import('./pages/upload-experiment/upload-experiment.routes'),
  },
  {
    path: ':id',
    canMatch: [isExperimentSelectedGuard],
    loadChildren: () =>
      import('./pages/experiment-details/experiment-details.routes'),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

export default EXPERIMENT_DATA_ROUTES;
