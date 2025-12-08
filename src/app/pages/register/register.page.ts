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

  companyList: any[] = [];
  factoryList: any[] = [];

  regForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    company_id: ['', Validators.required],
    factory_id: ['', Validators.required],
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

  ngOnInit() {
    this.loadCompanies();
    this.loadFactories();
  }

  // =========================
  // LOAD COMPANY
  // =========================
  loadCompanies() {
    this.http.get('http://localhost:3000/api/companies')
      .subscribe({
        next: (res: any) => {
          this.companyList = res || [];
          if (this.companyList.length) {
            this.regForm.patchValue({ company_id: this.companyList[0].id });
          }
        },
        error: (err) => {
          this.companyList = [];
          this.showToast('Gagal memuat daftar company');
          console.error(err);
        }
      });
  }

  // =========================
  // LOAD FACTORIES
  // =========================
  loadFactories() {
    this.http.get('http://localhost:3000/api/factories')
      .subscribe({
        next: (res: any) => {
          this.factoryList = res || [];
          if (this.factoryList.length) {
            this.regForm.patchValue({ factory_id: this.factoryList[0].id });
          }
        },
        error: (err) => {
          this.factoryList = [];
          this.showToast('Gagal memuat daftar factory');
          console.error(err);
        }
      });
  }

  goBack() {
    this.nav.back();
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
          this.regForm.reset({
            is_active: 'Y',
            created_by: 'system',
            updated_by: 'system'
          });
          this.nav.navigateBack('/login');
        },
        error: () => {
          this.showToast('Gagal membuat akun');
        }
      });
  }
}
