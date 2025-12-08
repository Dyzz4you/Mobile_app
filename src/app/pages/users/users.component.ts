import { Component, OnInit } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    HttpClientModule,
    TitleCasePipe
  ],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent implements OnInit {

  users: any[] = [];
  showForm: boolean = false;
  editingUser: any = null;
  form: any = {
    username: '',
    email: '',
    password: '',
    role: 'user',
    is_active: 'Y'
  };

  constructor(
    private http: HttpClient,
    private toast: ToastController,
    private nav: NavController
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  // Load semua user dari API
  loadUsers() {
    this.http.get('http://localhost:3000/api/users')
      .subscribe({
        next: (res: any) => { this.users = res.data; },
        error: async () => {
          const t = await this.toast.create({
            message: 'Gagal load data user',
            duration: 2000,
            color: 'danger'
          });
          t.present();
        }
      });
  }

  // Edit user
  editUser(user: any) {
    this.editingUser = user;
    this.showForm = true;
    this.form.username = user.username;
    this.form.email = user.email;
    this.form.password = '';
    this.form.role = user.role;
    this.form.is_active = user.is_active;
  }

  // Simpan perubahan user
  saveUser() {
    if (!this.editingUser) return; // Hanya edit, tidak ada tambah

    // Jangan kirim password jika kosong
    const payload = { ...this.form };
    if (!payload.password) delete payload.password;

    this.http.put(`http://localhost:3000/api/users/${this.editingUser.id}`, payload)
      .subscribe({
        next: async () => {
          const t = await this.toast.create({
            message: 'User berhasil diperbarui',
            duration: 2000,
            color: 'success'
          });
          t.present();
          this.loadUsers();
          this.cancelForm();
        },
        error: async () => {
          const t = await this.toast.create({
            message: 'Gagal memperbarui user',
            duration: 2000,
            color: 'danger'
          });
          t.present();
        }
      });
  }

  // Batal / tutup form
  cancelForm() {
    this.showForm = false;
    this.editingUser = null;
    this.resetForm();
  }

  // Reset form ke default
  resetForm() {
    this.form = {
      username: '',
      email: '',
      password: '',
      role: 'user',
      is_active: 'Y'
    };
  }

  // Hapus user
  deleteUser(user: any) {
    if (confirm(`Hapus user ${user.username}?`)) {
      this.http.delete(`http://localhost:3000/api/users/${user.id}`)
        .subscribe({
          next: () => this.loadUsers(),
          error: async () => {
            const t = await this.toast.create({
              message: 'Gagal menghapus user',
              duration: 2000,
              color: 'danger'
            });
            t.present();
          }
        });
    }
  }
}
