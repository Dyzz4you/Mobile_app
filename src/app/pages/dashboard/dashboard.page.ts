import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage {

  constructor(
    private nav: NavController,
    private toast: ToastController
  ) {}

  async showToast(msg: string) {
    const t = await this.toast.create({
      message: msg,
      duration: 1500,
      position: 'bottom'
    });
    t.present();
  }

  goTo(path: string) {
    this.nav.navigateForward(path);
  }

  onLogout() {
    this.showToast('Berhasil logout');

    // Hapus session jika diperlukan
    localStorage.removeItem('user');
    sessionStorage.clear();

    this.nav.navigateRoot('/login');
  }
}
