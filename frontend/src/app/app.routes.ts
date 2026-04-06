import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'banners',
    loadChildren: () =>
      import('./features/banners/routes').then(m => m.bannersRoutes),
  },
  { path: '', redirectTo: 'banners', pathMatch: 'full' },
];
