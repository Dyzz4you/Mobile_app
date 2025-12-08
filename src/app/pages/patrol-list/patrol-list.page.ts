import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, LoadingController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-patrol-list',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './patrol-list.page.html',
  styleUrls: ['./patrol-list.page.scss']
})
export class PatrolListPage implements OnInit {

  patrols: any[] = [];
  selectedPatrol: any = null;
  baseUrl = "http://localhost:3000/api/patrol_time";

  constructor(
    private http: HttpClient,
    private loadingCtrl: LoadingController
  ) {}

  ngOnInit() {
    this.loadPatrols();
  }

  async loadPatrols() {
    const loading = await this.loadingCtrl.create({ message: 'Loading...' });
    await loading.present();

    this.http.get<any[]>(this.baseUrl).subscribe({
      next: (res) => {
        this.patrols = res;
        loading.dismiss();
      },
      error: () => loading.dismiss()
    });
  }

  openDetail(id: number) {
    this.http.get(`${this.baseUrl}/${id}`).subscribe({
      next: (res) => {
        this.selectedPatrol = res;
      }
    });
  }

  closeDetail() {
    this.selectedPatrol = null;
  }
}
