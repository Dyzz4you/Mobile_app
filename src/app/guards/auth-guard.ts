import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // jika belum login
  if (!token) {
    window.location.href = '/login';
    return false;
  }

  // jika user mencoba ke halaman admin
  if (state.url.startsWith('/pages/admin') && role !== 'admin') {
    window.location.href = '/tabs/dashboard';
    return false;
  }

  // jika admin mencoba masuk dashboard user
  if (state.url.startsWith('/tabs') && role === 'admin') {
    window.location.href = '/pages/admin';
    return false;
  }

  return true;
};
