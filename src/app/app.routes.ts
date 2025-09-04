// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { roleGuard } from './core/auth/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'orders', pathMatch: 'full' },
  {
    path: '',
    children: [
     { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },

    //   { path: 'production', canActivate:[authGuard, roleGuard(['Productor','Beatmaker','Compositor','Vocalista','Admin'])], loadChildren: () => import('./features/production/production.routes').then(m => m.PRODUCTION_ROUTES) },
    //   { path: 'assets', canActivate:[authGuard], loadChildren: () => import('./features/assets/assets.routes').then(m => m.ASSETS_ROUTES) },
    //   { path: 'payments', canActivate:[authGuard], loadChildren: () => import('./features/payments/payments.routes').then(m => m.PAYMENTS_ROUTES) },
    //   { path: 'admin', canActivate:[authGuard, roleGuard(['Admin'])], loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES) }
     ]
  },
  { path:'**', redirectTo:'orders' }
];
