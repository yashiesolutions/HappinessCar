import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AlertController, NavController } from '@ionic/angular';

@Component({
  selector: 'app-delete-account',
  templateUrl: './delete-account.page.html',
  styleUrls: ['./delete-account.page.scss'],
})
export class DeleteAccountPage implements OnInit {

  username: string = '';
  mobileNumber: string = '';


  constructor(
    private alertController: AlertController,
    private navCtrl: NavController,
    private http: HttpClient
  ) { }

  ngOnInit() {}

  async confirmDelete() {
    
    if(!this.username || !this.mobileNumber) {
      this.showAlert('Error', 'Please enter your username and mobile number.');
      return;
    }

    const alert = await this.alertController.create({
      header: 'Confirm Delete',
      message: 'Are you sure you want to delete your account? This action is irreversible.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'alert-cancel-btn',
          handler: () => {
            console.log('Cancel clicked');
          }
        },
        {
          text: 'Delete',
          cssClass: 'alert-cancel-btn',
          handler: () => {
            this.deleteAccount();
          },
        },
      ],
      cssClass: 'custom-alert'
    });

    await alert.present();

  }

  deleteAccount() {
    const apiUrl = 'http://localhost/hcr/happinesscarrental/admin/admin/deleteAccount/'; 
    this.http.post(apiUrl, { username: this.username, mobileNumber: this.mobileNumber })
      .subscribe(
      async (response: any) => {
        this.showAlert('Success', 'Your account has been deleted.');
        this.navCtrl.navigateRoot('/login'); // Redirect to login or home
      },
      async (error) => {
        this.showAlert('Error', 'Failed to delete account. Please try again.');
      }
    );
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }

}
