import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, LoadingController, ToastController, ActionSheetController } from '@ionic/angular';
import { Geolocation } from '@capacitor/geolocation';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { BrowserQRCodeReader } from '@zxing/browser';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { defineCustomElements } from '@ionic/pwa-elements/loader';
defineCustomElements(window);

@Component({
  selector: 'app-patrol-form',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './patrol-form.page.html',
  styleUrls: ['./patrol-form.page.scss'],
})
export class PatrolFormPage implements OnInit {

  @ViewChild('videoPreview', { static: false }) videoPreview!: ElementRef<HTMLVideoElement>;

  scanner: BrowserQRCodeReader | null = null;
  isScanning: boolean = false;

  checkpoints: any[] = [];
  scannedCheckpoint: any = null;
  scanAttempt: boolean = false;

  note: string = '';
  photoData: string | null = null;

  latitude: number | null = null;
  longitude: number | null = null;

  API_URL = 'http://localhost:3000/api/patrol_time';
  loggedUser: any;

  constructor(
    private http: HttpClient,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private actionSheetCtrl: ActionSheetController
  ) { }

  async ngOnInit() {
    const storedUser = localStorage.getItem('loggedUser');
    if (storedUser) {
      this.loggedUser = JSON.parse(storedUser);
    }

    this.loadCheckpoints();
    this.getLocation();
  }


  // =====================================
  // LOAD CHECKPOINTS
  // =====================================
  loadCheckpoints() {
    this.http.get('http://localhost:3000/api/checkpoint')
      .subscribe((res: any) => {
        console.log("CHECKPOINTS LOADED:", res);
        this.checkpoints = res;
      });
  }


  // =====================================
  // GET LOCATION
  // =====================================
  async getLocation() {
    const position = await Geolocation.getCurrentPosition();
    this.latitude = position.coords.latitude;
    this.longitude = position.coords.longitude;
  }


  // =====================================
  // START QR SCAN
  // =====================================
  async startScan() {
    this.scanAttempt = true;
    this.isScanning = true;
    this.scannedCheckpoint = null;

    try {
      this.scanner = new BrowserQRCodeReader();
      const video = this.videoPreview.nativeElement;

      this.scanner.decodeFromVideoDevice(
        undefined,
        video,
        (result, err) => {
          if (result) {
            const qrValue = result.getText();
            console.log("RAW QR:", JSON.stringify(qrValue));
            this.handleQRResult(qrValue);
            this.stopScan();
          }
        }
      );

    } catch (error) {
      this.showToast("Gagal membuka kamera");
      console.error(error);
    }
  }


  // =====================================
  // STOP SCAN (ZXING FIX)
  // =====================================
  stopScan() {
    try {
      if (this.scanner) {
        // callback kosong → cara resmi hentikan scan
        this.scanner.decodeFromVideoDevice(
          undefined,
          this.videoPreview.nativeElement,
          () => {}
        );
      }

      // matikan kamera
      const video = this.videoPreview?.nativeElement;
      if (video && video.srcObject) {
        const stream = video.srcObject as MediaStream;
        stream.getTracks().forEach((track: MediaStreamTrack) => track.stop());
        video.srcObject = null;
      }

    } catch (err) {
      console.warn("Stop scan error:", err);
    }

    this.isScanning = false;
  }


  // =====================================
  // HANDLE QR RESULT (FIXED)
  // =====================================
  handleQRResult(qrValue: string) {
    const cleanQR = qrValue.trim().toUpperCase();

    console.log("CLEAN QR:", JSON.stringify(cleanQR));
    console.log("CHECKPOINT CODES:", this.checkpoints.map(c => c.code));

    const found = this.checkpoints.find(
      cp => cp.code.trim().toUpperCase() === cleanQR
    );

    if (found) {
      this.scannedCheckpoint = found;
      this.showToast("Checkpoint ditemukan: " + found.name);
    } else {
      this.scannedCheckpoint = null;
      this.showToast("QR tidak dikenali!");
    }
  }


  // =====================================
  // SUBMIT PATROL
  // =====================================
  async submitPatrol() {

    if (!this.scannedCheckpoint) {
      return this.showToast("Scan QR checkpoint dulu.");
    }

    const loading = await this.loadingCtrl.create({ message: 'Submitting...' });
    await loading.present();

    const payload = {
      user_id: this.loggedUser.id,
      checkpoint_id: this.scannedCheckpoint.id,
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

        this.scannedCheckpoint = null;
        this.note = '';
        this.photoData = null;

        this.getLocation();
        this.showToast("Patrol submitted!");
      },

      error: async (err) => {
        await loading.dismiss();
        this.showToast("Error submitting patrol");
        console.error(err);
      }
    });
  }


  // =====================================
  // FOTO
  // =====================================
  async takePhoto() {
    const sheet = await this.actionSheetCtrl.create({
      header: 'Pilih Sumber Foto',
      buttons: [
        { text: 'Kamera', icon: 'camera', handler: () => this.openPhoto(CameraSource.Camera) },
        { text: 'Galeri', icon: 'image', handler: () => this.openPhoto(CameraSource.Photos) },
        { text: 'Batal', role: 'cancel', icon: 'close' }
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


  // =====================================
  // TOAST
  // =====================================
  async showToast(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 1800,
      position: "bottom"
    });
    toast.present();
  }
}
