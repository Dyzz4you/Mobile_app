import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkpoints',
  standalone: true,
  templateUrl: './checkpoints.component.html',
  styleUrls: ['./checkpoints.component.scss'],
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class CheckpointsComponent implements OnInit {

  checkpoints: any[] = [];
  form!: FormGroup;

  isEditing = false;
  isAddMode = true;
  editId: number | null = null;

  // Jika route_id harus dinamis, nanti tinggal beri tahu
  routeId = 9;

  api = 'http://localhost:3000/api/checkpoint';

  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
    private toast: ToastController,
    private nav: NavController
  ) {}

  ngOnInit() {
    this.loadData();
    this.initForm();
  }

  goBack() {
    this.nav.back();
  }

  loadData() {
    this.http.get<any[]>(this.api).subscribe(res => {
      this.checkpoints = res;
    });
  }

  initForm() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      order_number: ['', Validators.required],
    });
  }

  openAdd() {
    this.isEditing = true;
    this.isAddMode = true;
    this.editId = null;
    this.form.reset();
  }

  goToAddCheckpoint() {
  this.isAddMode = true;
  this.isEditing = true;
  this.form.reset();
}

  openEdit(cp: any) {
    this.isEditing = true;
    this.isAddMode = false;
    this.editId = cp.id;

    this.form.patchValue({
      name: cp.name,
      code: cp.code,
      order_number: cp.order_number
    });
  }

  cancel() {
    this.isEditing = false;
  }

  save() {
    if (this.form.invalid) return;

    const body = {
      ...this.form.value,
      route_id: this.routeId,
      is_active: "Y",
      updated_by: 1
    };

    if (this.isAddMode) {

      const addBody = {
        ...body,
        created_by: 1
      };

      this.http.post(this.api, addBody).subscribe(() => {
        this.show('Berhasil menambah checkpoint');
        this.isEditing = false;
        this.loadData();
      });

    } else {

      this.http.put(`${this.api}/${this.editId}`, body).subscribe(() => {
        this.show('Berhasil mengedit checkpoint');
        this.isEditing = false;
        this.loadData();
      });
    }
  }

  delete(id: number) {
    this.http.delete(`${this.api}/${id}`).subscribe(() => {
      this.show('Berhasil menghapus checkpoint');
      this.loadData();
    });
  }

  async show(msg: string) {
    const t = await this.toast.create({ message: msg, duration: 1500 });
    t.present();
  }
}
