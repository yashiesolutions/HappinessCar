import { Component, OnInit } from '@angular/core';
import { UserApiService } from '../Api/user-api.service';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage';
@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.page.html',
  styleUrls: ['./bookings.page.scss'],
})
export class BookingsPage implements OnInit {
  ApiLink: any;
  bookings: any;
  constructor(public storage: Storage, public http: HttpClient, private UserApi: UserApiService) {
    this.ApiLink = UserApi.init();
    UserApi.ngOnInit();
    UserApi.con();
    this.getBookings();
  }
  ngOnInit() {
  }
   getBookings() {
    this.storage.get("HappinessuserLoginInfo").then((HappinessuserLoginInfo) => {
      if (HappinessuserLoginInfo != null) {
        let data = {
          "user_id": HappinessuserLoginInfo.user_id,
        }
        console.log(data);
         this.UserApi.showLoader();
        this.http.post(this.ApiLink + "order/getOrders", data)
          .subscribe((res: any) => {
            this.bookings = res.result;
            console.log(this.bookings);
            this.UserApi.dismiss();
          })
      }
      else {
        this.UserApi.presentToast('Please login to view your bookings')
      }
    })
  }
  viewBooking(i: any) {

  }
}


