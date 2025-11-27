import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {

  regForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    company_id: [1],
    factory_id: [1],
    is_active: ['Y'],
    created_by: ['system'],
    updated_by: ['system'],
  });

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private nav: NavController,
    private toast: ToastController
  ) {}

  // ✅ Tambahkan fungsi ini
  goBack() {
    this.nav.back();         // tombol kembali
  }

  async showToast(msg: string) {
    const t = await this.toast.create({
      message: msg,
      duration: 2000,
      position: 'bottom'
    });
    t.present();
  }

  onRegister() {

    if (this.regForm.invalid) {
      this.showToast('Harap isi semua data dengan benar');
      return;
    }

    this.http.post('http://localhost:3000/api/users', this.regForm.value)
      .subscribe({
        next: () => {
          this.showToast('Akun berhasil dibuat');
          this.nav.navigateBack('/login');
        },
        error: () => {
          this.showToast('Gagal membuat akun');
        }
      });
  }
}
