import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-riwayat',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './riwayat.page.html',
  styleUrls: ['./riwayat.page.scss'],
})
export class RiwayatPage implements OnInit {

  patrolList: any[] = [];
  userId: number | undefined;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  convertToLocal(dateString: string) {
  // Ubah "2025-11-25 01:11:55" menjadi format yang dipahami Date tanpa mengubah zona waktu
  const parts = dateString.split(/[- :]/);
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1; // JavaScript month mulai dari 0
  const day = Number(parts[2]);
  const hour = Number(parts[3]);
  const minute = Number(parts[4]);
  const second = Number(parts[5]);

  return new Date(year, month, day, hour, minute, second);
}

  toggleDetail(item: any) {
  item.showDetail = !item.showDetail;
  }


  loadData() {
    const storedUser = localStorage.getItem('loggedUser');

    // jika tidak ada user → arahkan ke login
    if (!storedUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    const user = JSON.parse(storedUser);
    this.userId = user.id; // BARU DI SINI AMBIL ID YANG BENAR

    console.log("USER ID:", this.userId);

    const API_URL = `http://localhost:3000/api/patrol_time/user_id/${this.userId}`;

    this.http.get<any[]>(API_URL).subscribe({
      next: (res) => {
        console.log("HASIL API:", res);
        this.patrolList = res;
      },
      error: (err) => {
        console.error('Error load riwayat:', err);
      }
    });
  }
}
