import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';   // ← Tambahkan ini
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    RouterModule,
    CommonModule        // ← Tambahkan ini supaya *ngIf tidak error
  ],
})
export class AppComponent {

  showTabs = true;

  constructor(
    private router: Router,
    private navCtrl: NavController,
    private toast: ToastController
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {

        const current = event.urlAfterRedirects;

        this.showTabs = !(current === '/login');
      });
  }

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
