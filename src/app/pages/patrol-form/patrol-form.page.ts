import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, LoadingController, ToastController, ActionSheetController } from '@ionic/angular';
import { Geolocation } from '@capacitor/geolocation';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-patrol-form',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './patrol-form.page.html',
  styleUrls: ['./patrol-form.page.scss'],
})
export class PatrolFormPage implements OnInit {

  checkpoints: any[] = [];
  checkpoint_id: number | null = null;

  note: string = '';
  photoData: string | null = null;

  latitude: number | null = null;
  longitude: number | null = null;

  API_URL = 'http://localhost:3000/api/patrol_time';

  // ✅ Tambahan yang wajib agar tidak error
  loggedUser: any;

  constructor(
    private http: HttpClient,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private actionSheetCtrl: ActionSheetController
  ) {}

  async ngOnInit() {

    // ✅ Ambil data user login
    const storedUser = localStorage.getItem('loggedUser');
    if (storedUser) {
      this.loggedUser = JSON.parse(storedUser);
      console.log("LOGGED USER:", this.loggedUser);
    }

    this.loadCheckpoints();
    this.getLocation();
  }

  loadCheckpoints() {
    this.http.get('http://localhost:3000/api/checkpoint')
      .subscribe((res: any) => {
        this.checkpoints = res;
      });
  }

  async getLocation() {
    const position = await Geolocation.getCurrentPosition();
    this.latitude = position.coords.latitude;
    this.longitude = position.coords.longitude;
  }

  async takePhoto() {
    const sheet = await this.actionSheetCtrl.create({
      header: 'Pilih Sumber Foto',
      buttons: [
        {
          text: 'Kamera',
          icon: 'camera',
          handler: () => this.openPhoto(CameraSource.Camera)
        },
        {
          text: 'Galeri',
          icon: 'image',
          handler: () => this.openPhoto(CameraSource.Photos)
        },
        {
          text: 'Batal',
          role: 'cancel',
          icon: 'close'
        }
      ]
    });

    await sheet.present();
  }

  async openPhoto(source: CameraSource) {
    const image = await Camera.getPhoto({
      quality: 80,
      resultType: CameraResultType.DataUrl,
      source: source
    });

    this.photoData = image.dataUrl!;
  }

  async submitPatrol() {
    const loading = await this.loadingCtrl.create({ message: 'Submitting...' });
    await loading.present();

    const payload = {
      user_id: this.loggedUser.id,
      checkpoint_id: this.checkpoint_id,
      patrol_at: new Date(),
      photo: this.photoData,
      note: this.note,
      latitude: this.latitude,
      longitude: this.longitude,
      created_by: this.loggedUser.id
    };

    this.http.post(this.API_URL, payload).subscribe({
      next: async () => {
        await loading.dismiss();

        this.checkpoint_id = null;
        this.note = '';
        this.photoData = null;

        this.getLocation();

        const toast = await this.toastCtrl.create({
          message: 'Patrol submitted!',
          duration: 2000,
          color: 'success'
        });
        toast.present();
      },

      error: async (err) => {
        await loading.dismiss();
        const toast = await this.toastCtrl.create({
          message: 'Error submitting patrol',
          duration: 2000,
          color: 'danger'
        });
        toast.present();
        console.log(err);
      }
    });
  }
}
