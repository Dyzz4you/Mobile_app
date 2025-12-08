import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, ToastController, IonModal } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {

  @ViewChild('passwordModal', { static: false }) passwordModal!: IonModal;

  user: any = null;

  oldPassword = '';
  newPassword = '';
  confirmPassword = '';

  constructor(
    private http: HttpClient,
    private nav: NavController,
    private toast: ToastController
  ) {}

  ngOnInit() {
    this.loadUserProfile();
  }

  loadUserProfile() {
    const loggedUser = localStorage.getItem('loggedUser');

    if (!loggedUser) {
      this.showToast('User tidak ditemukan');
      this.nav.navigateRoot('/login');
      return;
    }

    const parsedUser = JSON.parse(loggedUser);
    const username = parsedUser.username;

    this.http.get(`http://localhost:3000/api/users/by-username/${username}`)
      .subscribe({
        next: (res: any) => {
          this.user = res;
        },
        error: () => {
          this.showToast('Gagal memuat data user');
        }
      });
  }

  // ===============================
  // MODAL PASSWORD
  // ===============================
  openPasswordModal() {
    this.passwordModal.present();
  }

  closePasswordModal() {
    this.passwordModal.dismiss();
    this.oldPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }

changePassword() {
  if (!this.oldPassword || !this.newPassword || !this.confirmPassword) {
    this.showToast('Harap isi semua kolom');
    return;
  }

  if (this.newPassword !== this.confirmPassword) {
    this.showToast('Konfirmasi password tidak cocok');
    return;
  }

  const payload: any = {
    username: this.user.username,
    email: this.user.email,
    is_active: this.user.is_active,
    password: this.newPassword
  };

  this.http.put(`http://localhost:3000/api/users/${this.user.id}`, payload)
    .subscribe({
      next: async () => {

        this.showToast('Password berhasil diperbarui');

        // Tutup modal
        this.closePasswordModal();

        // Hapus sesi user
        localStorage.removeItem('token');
        localStorage.removeItem('loggedUser');

        // Navigasi ke login
        this.nav.navigateRoot('/login');
      },
      error: () => {
        this.showToast('Gagal mengubah password');
      }
    });
}

  async showToast(msg: string) {
    const toast = await this.toast.create({
      message: msg,
      duration: 2000
    });
    toast.present();
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedUser');
    this.nav.navigateRoot('/login');
  }
}
