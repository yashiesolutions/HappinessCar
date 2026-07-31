import { Component, OnInit, } from '@angular/core';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
import { UserApiService } from '../Api/user-api.service';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage';
import { Checkout } from 'capacitor-razorpay';
import { AlertController } from '@ionic/angular';
import { DatePipe } from '@angular/common';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';

@Component({
  selector: 'app-cab-details',
  templateUrl: './cab-details.page.html',
  styleUrls: ['./cab-details.page.scss'],
})
export class CabDetailsPage implements OnInit {
  classApplied: boolean = false;
  classApplied2: boolean = false;
  gender: any;
  coupenCode: any;
  searchResult: any;
  car_id: any;
  cars: any;
  ApiLink: any;
  user_data: any;
  billName: any;
  gstNo: any;
  pickup_date: any;
  return_date: any;
  days: any
  booking_type: any
  constructor(private inappBrowser: InAppBrowser, private datePipe: DatePipe, private alertController: AlertController, public storage: Storage, public http: HttpClient, private UserApi: UserApiService, private route: ActivatedRoute, private router: Router) {
    this.ApiLink = UserApi.init();
    UserApi.ngOnInit();
    UserApi.con();
    route.queryParams.subscribe(params => {
      if (router.getCurrentNavigation()?.extras.state) {
        this.searchResult = router.getCurrentNavigation()?.extras.state?.['searchRes'];
        console.log(this.searchResult);
        this.cars = router.getCurrentNavigation()?.extras.state?.['searchRes'].cars
        console.log(this.cars);
        this.car_id = router.getCurrentNavigation()?.extras.state?.['car_id'];
        console.log(this.car_id);
        this.pickup_date = new Date(this.searchResult.pickup_date);
        this.return_date = new Date(this.searchResult.return_date);
        this.booking_type = this.searchResult.type
        if (this.booking_type == "Roundway") {
          var Time = this.return_date.getTime() - this.pickup_date.getTime();
          this.days = Math.ceil(Time / (1000 * 3600 * 24));

          if (this.days < 1) {
            this.days = 1;

          }
        }
        else {
          this.days = 1
        }
        this.pickup_date = this.datePipe.transform(this.pickup_date, 'dd MMM yyyy, h:mm a');
        this.return_date = this.datePipe.transform(this.return_date, 'dd MMM yyyy, h:mm a');
      }
    });
  }
  // bookCab(car: any, b_type: any) {
  //   this.storage.get("HappinessuserLoginInfo").then((HappinessuserLoginInfo) => {
  //     if (HappinessuserLoginInfo != null) {
  //       this.user_data = HappinessuserLoginInfo;
  //       console.log(HappinessuserLoginInfo);
  //       // create razorpay Order
  //       let pay_data = {
  //         "amount": Math.round(car.advance_amount)
  //       }
  //       console.log(car);
  //       console.log(b_type);
  //       this.http.post(this.ApiLink + "order/add", pay_data)
  //         .subscribe((res: any) => {
  //           let response = res;
  //           console.log(response);
  //           let advance_amount = response.amount * 100
  //           if (response.status == "ok") {
  //             this.payWithRazorpay(car, advance_amount, response.id, b_type);
  //             console.log(response);
  //             // if (b_type == "roundway") {
  //             //   this.bookRoundCab(car, response.id);
  //             // }
  //           }
  //           else {
  //             this.UserApi.presentToast(response.message);
  //           }
  //         })
  //       // End razorpay Order
  //     }
  //     else {
  //       this.UserApi.presentToast('Please login book')
  //     }
  //   })
  // }

  haveCoupen() {
    // this.classApplied = !this.classApplied;
    console.log(this.classApplied)
    if (this.classApplied) {
      this.classApplied = false;
    }
    else {
      this.classApplied = true;
    }
  }
  haveBilling() {
    // this.classApplied = !this.classApplied;
    console.log(this.classApplied2)
    if (this.classApplied2) {
      this.classApplied2 = false;
    }
    else {
      this.classApplied2 = true;
    }
  }
  // async payWithRazorpay(car: any, advance_amount: any, razorpay_payment_id: any, b_type: any) {
  //   console.log(advance_amount);
  //   const options = {
  //     key: 'rzp_test_3hszrnW5VVLK7v',
  //     amount: advance_amount.toString(),
  //     description: 'Book Now',
  //     image: 'https://happinesscarrental.com/wp-content/themes/happiness-car-rental/assets/images/logo1.png',
  //     order_id: razorpay_payment_id,//Order ID generated in Step 1
  //     currency: 'INR',
  //     name: this.user_data.user_name,
  //     prefill: {
  //       email: this.user_data.email,
  //       contact: this.user_data.mobile
  //     },
  //     theme: {
  //       color: '#3399cc'
  //     }
  //   }
  //   try {
  //     let data = (await Checkout.open(options));
  //     let evl = eval(data.response)
  //     let payData = {
  //       "order_d": razorpay_payment_id,
  //       "razorpay_payment_id": evl.razorpay_payment_id,
  //       "razorpay_order_id": evl.razorpay_order_id,
  //       "razorpay_signature": evl.razorpay_signature
  //     }
  //     // alert(JSON.stringify(payData));
  //     if (b_type == "roundway") {
  //       this.bookRoundCab(car, razorpay_payment_id, payData);
  //     }
  //     else if (b_type == "oneway") {
  //       this.bookOnewayCab(car, razorpay_payment_id, payData);
  //     }
  //     else {
  //       this.bookLocalCab(car, razorpay_payment_id, payData);
  //     }
  //   } catch (error: any) {
  //     let errorObj = JSON.parse(error['code'])
  //     alert(errorObj.description);
  //   }
  // }

  bookCab(car: any, b_type: any) {
    this.storage.get("HappinessuserLoginInfo").then((HappinessuserLoginInfo) => {
      if (HappinessuserLoginInfo != null) {
        this.user_data = HappinessuserLoginInfo;
        console.log(HappinessuserLoginInfo);
        let data = {
          "user_id": this.user_data.user_id,
          "pickup_date": this.searchResult.pickup_date,
          "return_date": this.searchResult.return_date,
          "car_type_id": car.type_id,
          "type": b_type,
          "distance": this.searchResult.km,
          "total_km": this.searchResult.all_km,
          "destination_address": this.searchResult.destination_address,
          "pickup_address": this.searchResult.pickup_address,
          "coupon_id": "",
          "discount": "0",
          "is_female_driver": this.searchResult.is_female_driver,
          "driver_da": car.driver_da * this.days,
          "customer_km": car.customer_km,
          "driver_km": car.driver_km,
          "extra_km": car.extra_km,
          "amount": car.amount * this.days,
          "driver_amount": car.driver_amount * this.days,
          "type_name": car.type_name,
          "advance_pay_amount": car.advance_amount * this.days,
          "gst_percentage": car.gst_percentage,
          "gst_amount": car.gst_amount * this.days,
          "billing_name": this.billName,
          "gst_no": this.gstNo
        }
        console.log(data);
        this.UserApi.showLoader();
        this.http.post(this.ApiLink + "order/book", data)
          .subscribe((res: any) => {
            let response = res;
            console.log(response);
            if (response.status = "success") {
              this.UserApi.presentToast(response.message);
              
              this.createPayment(response.enc_val, response.access_code)
            }
            else {
              this.UserApi.presentToast(response.message);
            }

          })
      }
      else {
        this.UserApi.presentToast('Please login to book');
      }
    })
  }
  createPayment(enc_val: string, access_code: string) {
    var ref = this.inappBrowser.create('https://secure.ccavenue.com/transaction.do?command=initiateTransaction&encRequest=' + enc_val + '&access_code=' + access_code + '', '_self',
      {
        location: 'no',
        hardwareback: 'yes',
        zoom: 'no',
        fullscreen: 'no'
      }
    );
    ref.on('exit').subscribe(() => {
      console.log("exit called");
    });
    ref.on('loadstart').subscribe((event) => {
      console.log(event.url);
      console.log("loadstart");
      let url = event.url
      if (url.includes("https://www.happinesscarrental.com/booking/index.php")) {
        ref.close();
        this.router.navigate(['bookings']);
      }
    })
  }
  // bookOnewayCab(car: any, razorpay_payment_id: any, payData: any) {
  //   let data = {
  //     "user_id": this.user_data.user_id,
  //     "pickup_date": this.searchResult.pickup_date,
  //     "car_type_id": car.type_id,
  //     "type": "oneway",
  //     "distance": this.searchResult.km,
  //     "total_km": this.searchResult.all_km,
  //     "destination_address": this.searchResult.destination_address,
  //     "pickup_address": this.searchResult.pickup_address,
  //     "order_id": razorpay_payment_id,
  //     "coupen_id": "",
  //     "discount": "0",
  //     "is_female_driver": this.searchResult.is_female_driver,
  //     "driver_da": car.driver_da,
  //     "customer_km": car.customer_km,
  //     "driver_km": car.driver_km,
  //     "extra_km": car.extra_km,
  //     "amount": car.amount,
  //     "driver_amount": car.driver_amount,
  //     "type_name": car.type_name,
  //     "advance_pay_amount": car.advance_amount,
  //     "gst_percentage": car.gst_percentage,
  //     "gst_amount": car.gst_amount,
  //     "razorpay_payment_id": payData.razorpay_payment_id,
  //     "razorpay_order_id": payData.razorpay_order_id,
  //     "razorpay_signature": payData.razorpay_signature,
  //     "billing_name": this.billName,
  //     "gst_no": this.gstNo
  //   }
  //   this.UserApi.showLoader();
  //   this.http.post(this.ApiLink + "order/book", data)
  //     .subscribe((res: any) => {
  //       let response = res;
  //       console.log(response.status);
  //       if (response.status = "success") {
  //         this.UserApi.presentToast(response.message);
  //         this.router.navigate(['bookings']);
  //       }
  //       else {
  //         this.UserApi.presentToast(response.message);
  //       }
  //     })
  // }
  // bookLocalCab(car: any, razorpay_payment_id: any, payData: any) {
  //   let data = {
  //     "user_id": this.user_data.user_id,
  //     "pickup_date": this.searchResult.pickup_date,
  //     "return_date": this.searchResult.return_date,
  //     "car_type_id": car.type_id,
  //     "type": "local",
  //     "distance": this.searchResult.km,
  //     "total_km": this.searchResult.all_km,
  //     "destination_address": this.searchResult.destination_address,
  //     "pickup_address": this.searchResult.pickup_address,
  //     "order_id": razorpay_payment_id,
  //     "coupen_id": "",
  //     "discount": "0",
  //     "is_female_driver": this.searchResult.is_female_driver,
  //     "driver_da": car.driver_da,
  //     "customer_km": car.customer_km,
  //     "driver_km": car.driver_km,
  //     "extra_km": car.extra_km,
  //     "amount": car.amount,
  //     "driver_amount": car.driver_amount,
  //     "type_name": car.type_name,
  //     "advance_pay_amount": car.advance_amount,
  //     "gst_percentage": car.gst_percentage,
  //     "gst_amount": car.gst_amount,
  //     "razorpay_payment_id": payData.razorpay_payment_id,
  //     "razorpay_order_id": payData.razorpay_order_id,
  //     "razorpay_signature": payData.razorpay_signature,
  //     "billing_name": this.billName,
  //     "gst_no": this.gstNo
  //   }
  //   this.UserApi.showLoader();
  //   this.http.post(this.ApiLink + "order/book", data)
  //     .subscribe((res: any) => {
  //       let response = res;
  //       console.log(response.status);
  //       if (response.status = "success") {
  //         this.UserApi.presentToast(response.message);
  //         this.router.navigate(['bookings']);
  //       }
  //       else {
  //         this.UserApi.presentToast(response.message);
  //       }
  //     })
  // }
  ngOnInit() {
  }
}
