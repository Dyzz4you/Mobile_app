import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  { path: 'register', loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage) },

  {
    path: 'pages/admin',
    loadComponent: () => import('./pages/admin/admin.page').then(m => m.AdminPage),
    canActivate: [authGuard]
  },

  {
    path: 'pages/patrol-form',
    loadComponent: () => import('./pages/patrol-form/patrol-form.page').then(m => m.PatrolFormPage),
    canActivate: [authGuard]
  },

  {
    path: 'riwayat',
    loadComponent: () => import('./pages/riwayat/riwayat.page').then(m => m.RiwayatPage),
    canActivate: [authGuard]
  },

  {
  path: 'tabs',
  loadComponent: () => import('./pages/tabs/tabs.page').then(m => m.TabsPage),
  canActivate: [authGuard],
  children: [
    { 
      path: 'dashboard', 
      loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage),
      canActivate: [authGuard]
    },

    { 
      path: 'riwayat', 
      loadComponent: () => import('./pages/riwayat/riwayat.page').then(m => m.RiwayatPage),
      canActivate: [authGuard]
    },

    { 
      path: 'profile', 
      loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage),
      canActivate: [authGuard]
    },

    { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
  ]
  },

  // PASTIKAN WILDCARD PALING BAWAH
  { path: '**', redirectTo: 'login' }
];
