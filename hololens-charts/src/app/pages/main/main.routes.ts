import { Routes } from "@angular/router";

export const MAIN_ROUTES: Routes = [
    {
        title: 'Main',
        path: '',
        loadComponent: () => import('./main.component').then(m => m.MainComponent)
    }
]

export default MAIN_ROUTES;