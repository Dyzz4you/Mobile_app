import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token'); // Sesuaikan jika pakai storage lain

    if (token) {
      return true; // Jika sudah login
    }

    // Jika belum login, arahkan ke halaman login
    this.router.navigate(['/login']);
    return false;
  }
}
