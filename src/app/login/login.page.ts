import {
  Component,
  OnInit,
  NgZone,
  ViewChild,
  ViewEncapsulation,
  AfterContentChecked,
} from '@angular/core';
import { ToastController } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage';
import { UserApiService } from '../Api/user-api.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class LoginPage implements AfterContentChecked {
  ApiLink: any;
  mobile: any;
  otp: any;
  banners: any;
  otpSent: boolean = false;
  user_id: any;

  constructor(
    public route: Router,
    public http: HttpClient,
    private UserApi: UserApiService,
    public toastCtrl: ToastController,
    public storage: Storage,
    private ngZone: NgZone
  ) {
    this.ApiLink = UserApi.init();
    UserApi.con();
  }

  ionViewWillEnter(){
    this.otp = '';
    this.mobile = '';
    this.otpSent = false;
  }

  async verifyOTP() {
    let data = {
      user_id: this.user_id,
      otp: this.otp,
    };
    console.log(data);
    await this.UserApi.showLoader();
    this.http.post(this.ApiLink + 'users/verifyotp', data).subscribe({
      next: (res: any) => {
        let response = res;
        console.log(response);
        if (response.status == 'ok') {
          this.storage.set('HappinessuserLoginInfo', response).then((data) => {
            this.UserApi.presentToast('Login Successfull');
            this.UserApi.updateLogin();
            this.route.navigate(['/home']);
          });
        } else {
          this.UserApi.presentToast(response.message);
        }

        console.log('Subscribe called');
      },
      error: (e) => console.error(e),
      complete: () => console.info('complete'),
    });
  }

  ngAfterContentChecked() {}
  async ngOnInit() {
    // await this.storage.create();
  }
  async sendOTP() {
    console.log(this.mobile);
    let data = {
      mobile: this.mobile,
    };
    await this.UserApi.showLoader();
    this.http
      .post(this.ApiLink + '/users/register', data)
      .subscribe((res: any) => {
        let response = res;
        console.log(response);
        if (response[0].status == 'ok') {
          this.otpSent = true;
          this.user_id = response[0].user_id;
          // this.UserApi.presentToast(response.otp);
        } else {
          this.UserApi.presentToast(response.message);
        }
        this.UserApi.dismiss();
      });
  }
  onOtpChange(e: any) {
    this.otp = e;
    console.log(this.otp);
  }
}
