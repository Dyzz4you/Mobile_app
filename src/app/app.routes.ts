import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage) },
  { path: 'register', loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage) },

  // Halaman admin dipisah
  { 
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.page').then(m => m.AdminPage),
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

  // Halaman tambahan
  { 
    path: 'pages/patrol-form',
    loadComponent: () => import('./pages/patrol-form/patrol-form.page').then(m => m.PatrolFormPage),
    canActivate: [authGuard]
  },

  {
  path: 'pages/users',
  loadComponent: () => import('./pages/users/users.component').then(m => m.UsersComponent),
  canActivate: [authGuard]
  },  

  {
  path: 'pages/checkpoints',
  loadComponent: () => import('./pages/checkpoints/checkpoints.component').then(m => m.CheckpointsComponent),
  canActivate: [authGuard]
  },
  
  {
    path: 'pages/patrol-list',
    loadComponent: () => import('./pages/patrol-list/patrol-list.page').then( m => m.PatrolListPage)
  },

  // Wildcard
  { path: '**', redirectTo: 'login' },

];
