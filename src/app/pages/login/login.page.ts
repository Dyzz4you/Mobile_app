import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private nav: NavController,
    private toast: ToastController
  ) {}

  async showToast(msg: string) {
    const t = await this.toast.create({
      message: msg,
      duration: 2000,
      position: 'bottom'
    });
    t.present();
  }

  goToRegister() {
    this.nav.navigateForward('/register');
  }

  onLogin() {
    const username = this.loginForm.value.username;
    const password = this.loginForm.value.password;

    this.http.get(`http://localhost:3000/api/users/by-username/${username}`)
      .subscribe({
        next: (user: any) => {

          // cek password
          if (user.password === password) {

            // simpan token login
            localStorage.setItem('token', 'loggedin');

            // simpan full data user (termasuk role)
            localStorage.setItem('loggedUser', JSON.stringify(user));
            localStorage.setItem('role', user.role);

            this.showToast('Login sukses');

            // === REDIRECT BERDASARKAN ROLE ===
            if (user.role === 'admin') {
              this.nav.navigateRoot('/pages/admin');   // admin dashboard
            } else {
              this.nav.navigateRoot('/tabs/dashboard'); // dashboard user biasa
            }

          } else {
            this.showToast('Password salah');
          }
        },
        error: () => {
          this.showToast('User tidak ditemukan');
        }
      });
  }
}
