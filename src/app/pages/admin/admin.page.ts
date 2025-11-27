import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
})
export class AdminPage implements OnInit {

  totalUsers: number = 0;
  totalReports: number = 0;
  recentReports: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    // GET total user
    this.http.get('http://localhost:3000/api/users/count').subscribe((res: any) => {
      this.totalUsers = res.count;
    });

    // GET total report
    this.http.get('http://localhost:3000/api/reports/count').subscribe((res: any) => {
      this.totalReports = res.count;
    });

    // GET laporan terbaru
    this.http.get('http://localhost:3000/api/reports/latest')
      .subscribe((res: any) => {
        this.recentReports = res;
      });
  }

}
