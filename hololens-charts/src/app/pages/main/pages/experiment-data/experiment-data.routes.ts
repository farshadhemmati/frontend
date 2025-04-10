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
      import('./experiment-data.component').then(
        (m) => m.ExperimentDataComponent,
      ),
  },
  {
    path: ':id',
    canMatch: [isExperimentSelectedGuard],
    loadChildren: () =>
      import('./pages/experiment-details/experiment-details.routes').then(
        (m) => m.EXPERIMENT_DETAILS_ROUTES,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

export default EXPERIMENT_DATA_ROUTES;
