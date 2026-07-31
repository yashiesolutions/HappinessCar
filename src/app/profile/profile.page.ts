import { Component, OnInit, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage';
import { UserApiService } from '../Api/user-api.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  classApplied: any;
  classApplied2: any;
  ApiLink: any;
  user_id: any;
  name: any;
  email: any;
  mobile: any;
  address: any;
  gender: any;
  constructor(private UserApi: UserApiService, public storage: Storage,
    public http: HttpClient, private ngZone: NgZone) {
    this.ApiLink = UserApi.init();
    UserApi.ngOnInit();
    UserApi.con();
    this.storage.get("HappinessuserLoginInfo").then((HappinessuserLoginInfo) => {
      if (HappinessuserLoginInfo != null) {
        console.log(HappinessuserLoginInfo);
        this.user_id = HappinessuserLoginInfo.user_id;
        this.name = HappinessuserLoginInfo.user_name;
        this.email = HappinessuserLoginInfo.email;
        this.mobile = HappinessuserLoginInfo.mobile;
        this.address = HappinessuserLoginInfo.address;
        this.gender = HappinessuserLoginInfo.gender;
        console.log(HappinessuserLoginInfo);
        if (this.gender == "Male") {
          this.male()
        }
        if (this.gender == "Female") {
          this.female();
        }
      }
    })

  }
  ngOnInit() {
  }
  male() {
    // this.classApplied = !this.classApplied;
    this.gender = "Male";
      console.log("male")
    // if (this.classApplied) {
    //   this.classApplied2 = false;
    //   this.gender = "Male";
    //   console.log("male")
    // }
    // else {
    //   this.gender = "";
    //   console.log("no male")
    // }
  }
  female() {
    this.gender = "Female";
      console.log("female")
    // this.classApplied2 = !this.classApplied2;
    // if (this.classApplied2) {
    //   this.classApplied = false;
      
    // }
    // else {
    //   this.gender = "";
    //   console.log("no female")
    // }
  }

  selectGender(gender: string) {
  const options = document.querySelectorAll('.gender-option img, .gender-option label');
  options.forEach(el => el.classList.remove('active'));

  if (gender === 'male') {
    document.querySelector('.gender-option:first-child img')?.classList.add('active');
    document.querySelector('.gender-option:first-child label')?.classList.add('active');
  } else {
    document.querySelector('.gender-option:last-child img')?.classList.add('active');
    document.querySelector('.gender-option:last-child label')?.classList.add('active');
  }
}

  async updateProfile() {
    let reg = /^\S+@(([a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6})$/;
    console.log(this.email);
    if (reg.test(this.email)) {
      let data = {
        "user_id": this.user_id,
        "user_name": this.name,
        "email": this.email,
        "mobile": this.mobile,
        "gender": this.gender,
        "address": this.address,
      }
      console.log(data);
      await this.UserApi.showLoader();
      this.http.post(this.ApiLink + "users/update", data)
        .subscribe((res: any) => {
          let response = res;
          console.log(response);
          if (response.status == "ok") {
            this.storage.set("HappinessuserLoginInfo", data).then((data) => {
              this.UserApi.presentToast(response.message);
            });
          }
          else {
            this.UserApi.presentToast(response.message);
          }
          this.UserApi.dismiss();
        })
    }
    else {
      this.UserApi.presentToast("Enter Valid Email Address..!");
    }
  }
}
