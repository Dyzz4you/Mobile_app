import { Component } from '@angular/core';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
})
export class TabsPage {

  constructor(
    private navCtrl: NavController,
    private toast: ToastController
  ) {}

  async onLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedUser');

    const t = await this.toast.create({
      message: 'Berhasil logout',
      duration: 1500,
      color: 'danger'
    });
    t.present();

    this.navCtrl.navigateRoot('/login');
  }
}
