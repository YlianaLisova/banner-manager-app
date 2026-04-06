import { Routes } from '@angular/router';

export const bannersRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/banner-list/banner-list.component').then(m => m.BannerListComponent),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./pages/banner-form/banner-form.component').then(m => m.BannerFormComponent),
  },
  {
    path: 'edit/:id',
    loadComponent: () =>
      import('./pages/banner-form/banner-form.component').then(m => m.BannerFormComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/banner-detail/banner-detail.component').then(m => m.BannerDetailComponent),
  },
];
