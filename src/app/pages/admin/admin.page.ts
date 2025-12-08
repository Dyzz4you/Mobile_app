import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-Admin',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
})
export class AdminPage {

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

  logout() {
    this.showToast('Berhasil logout');

    // Hapus session jika diperlukan
    localStorage.removeItem('user');
    sessionStorage.clear();

    this.nav.navigateRoot('/login');
  }
}
