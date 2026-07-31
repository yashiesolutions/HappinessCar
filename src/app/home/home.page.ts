import { Component, OnInit, NgZone, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserApiService } from '../Api/user-api.service';
import { Geolocation } from '@capacitor/geolocation';
import { Router, NavigationExtras } from '@angular/router';
import { LocationAccuracy } from '@awesome-cordova-plugins/location-accuracy/ngx';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';
import { Browser } from '@capacitor/browser';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import * as moment from 'moment';
import { IonModal } from '@ionic/angular';
import { DatePipe } from '@angular/common';
declare var google: any;
@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})

export class HomePage implements OnInit {
  @ViewChild('startDateModal', { static: true }) startDateModal!: IonModal;
  @ViewChild('roundTripPickUpDateModal', { static: true }) roundTripPickUpDateModal!: IonModal;
  @ViewChild('roundTripReturnDateModal', { static: true }) roundTripReturnDateModal!: IonModal;
  @ViewChild('oneWayPickUpDateModal', { static: true }) oneWayPickUpDateModal!: IonModal;
  
  
  selectedDropDate! : string;
  selectedPickupDate! : string;
  selectedOnePickupDate! : string;
  // selectedLocalPickupDate: any;
  enableMeridian: boolean = true;
  touchUi: boolean = true;
  PickupMinDate = new Date();
  DropMindate: any;
  ApiLink: any;
  Districts: any;
  // Google Place Api
  lat: any;
  long: any;
  showNearbyPickup: boolean = false;
  showNearbyDrop: boolean = false;
  pickAdress: any;
  dropAddress: any
  GoogleAutocomplete: any;
  autocompletePickupItems: any[];
  autocompleteDropItems: any[];
  isFemale: number = 0;
  google: any;
  package: any;
  all_packages: any;
  selectedLocalPickupDate! : string;
  currDate! : string;

  formattedStartDate: any;
  formattedRoundTripPickupDate: any;
  formattedRoundTripReturnDate: any;
  formattedOneWayPickupDate: any;

  // End Google Place Api
  constructor(private locationAccuracy: LocationAccuracy, private androidPermissions: AndroidPermissions,
    private router: Router, private ngZone: NgZone, public http: HttpClient, private UserApi: UserApiService, private datePipe: DatePipe,) {
    this.ApiLink = UserApi.init();
    UserApi.ngOnInit();
    UserApi.con();
    // this.getDistricts();
    // Location api
    this.GoogleAutocomplete = new google.maps.places.AutocompleteService();
    this.autocompletePickupItems = [];
    this.autocompleteDropItems = []
    console.log(this.PickupMinDate);
    this.getPackage();
    // this.openCapacitorSite();
  }
  // openCapacitorSite = async () => {
  //   await Browser.open({ url: 'http://capacitorjs.com/' });
  // };
  ngOnInit() {

    const now = new Date();
  this.currDate = this.toLocalISOString(now);            // for [min]
  this.selectedOnePickupDate = this.toLocalISOString(now);

    this.formattedStartDate = this.datePipe.transform(this.currDate, 'dd MMM YYYY HH:mm ');
    this.formattedRoundTripPickupDate = this.datePipe.transform(this.currDate, 'dd MMM YYYY HH:mm ');
    this.formattedRoundTripReturnDate = this.datePipe.transform(this.currDate, 'dd MMM YYYY HH:mm ');
    this.formattedOneWayPickupDate = this.datePipe.transform(this.currDate, 'dd MMM YYYY HH:mm ');    
  }

  openStartDateModal() {
     this.startDateModal.present();
  }

  openRoundTripPickUpDateModal() {
     this.roundTripPickUpDateModal.present();
  }

  openRoundTripReturnDateModal() {
     this.roundTripReturnDateModal.present();
  }

  openOneWayPickUpDateModal() {
     this.oneWayPickUpDateModal.present();
  }

  onDateChange(event: any) {
    this.selectedLocalPickupDate = event.detail.value;  // Update ISO date    
    this.formattedStartDate = this.datePipe.transform(this.selectedLocalPickupDate, 'dd MMM D YYYY HH:mm ');
  }

  onRoundTripPickUpDateChange(event: any) {
    this.selectedPickupDate = event.detail.value;  // Update ISO date    
    this.formattedRoundTripPickupDate = this.datePipe.transform(this.selectedPickupDate, 'dd MMM YYYY HH:mm ');
  }

  onRoundTripReturnDateChange(event: any) {
    this.selectedDropDate = event.detail.value;  // Update ISO date    
    this.formattedRoundTripReturnDate = this.datePipe.transform(this.selectedDropDate, 'dd MMM YYYY HH:mm ');
  }

  onOneWayPickUpDateChange(event: any) {
    this.selectedPickupDate = event.detail.value;  // Update ISO date    
    this.formattedOneWayPickupDate = this.datePipe.transform(this.selectedPickupDate, 'dd MMM YYYY HH:mm ');
  }

  private toLocalISOString(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const off = -d.getTimezoneOffset(); // minutes, IST => -(-330)=+330
  const sign = off >= 0 ? '+' : '-';
  const hh = pad(Math.floor(Math.abs(off) / 60));
  const mm = pad(Math.abs(off) % 60);
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}` +
         `T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` +
         `${sign}${hh}:${mm}`;
}

  formatDate(isoDate: string): string {
    const date = new Date(isoDate);
    return new Intl.DateTimeFormat('en-US').format(date);  // 'MM/dd/yyyy'
  }

  // PickupChanged() {
  //   console.log(this.selectedPickupDate)
  //   this.DropMindate = this.selectedPickupDate;
  //   this.selectedDropDate = moment(this.DropMindate, 'ddd MMM D YYYY HH:mm A');
  //   this.selectedDropDate.set({ h: 23, m: 59 });
  //   // this.selectedDropDate = this.selectedPickupDate._d;
  // }
  // PickupChangedone() {
  //   console.log(this.selectedOnePickupDate)
  //   this.DropMindate = this.selectedOnePickupDate._d;
  //   this.selectedOnePickupDate = this.selectedOnePickupDate._d;
  // }
  // getDistricts() {
  //   let data = {
  //   }
  //   console.log(this.Districts);
  //   this.UserApi.showLoader();
  //   this.http.post(this.ApiLink + "getDistrictList.php", data)
  //     .subscribe((res: any) => {
  //       this.Districts = res;
  //       console.log(this.Districts);
  //       this.UserApi.dismiss
  //     })
  // }
  async ShowOutRound() {
    // calculate days between dates
    var date1 = new Date(this.selectedPickupDate);
    var date2 = new Date(this.selectedDropDate);
    var Time = date2.getTime() - date1.getTime();
    var Days = Time / (1000 * 3600 * 24);
    console.log(Days);
    console.log(this.selectedPickupDate);
    console.log(this.pickAdress);
    console.log(this.selectedDropDate);
    console.log(this.dropAddress);
    if (this.selectedPickupDate != undefined) {
      if (this.pickAdress != undefined) {
        if (this.selectedDropDate != undefined) {
          if (this.dropAddress != undefined) {
            let data = {
              "pickup_date": this.selectedPickupDate,
              "return_date": this.selectedDropDate,
              "pickup_address": this.pickAdress,
              "destination_address": this.dropAddress,
              "is_female_driver": this.isFemale
              // "pickup_date": "4-May-2023",
              // "pickup_address": "Aurangabad,Maharashtra,India",
              // "destination_address": "Mumbai, Maharashtra,India"
            }
            console.log(data);
            await this.UserApi.showLoader();
            this.http.post(this.ApiLink + "search/roundway", data)
              .subscribe((res: any) => {
                this.UserApi.dismiss();
                if (res.status == "error") {
                  this.UserApi.presentToast(res.message)
                }
                else {
                  let navigationExtras: NavigationExtras = {
                    state: res
                  };
                  this.router.navigate(['search-result/'], navigationExtras);
                }
                console.log(res);

              })

          }
          else {
            this.UserApi.presentToast('Please Enter Drop Address');

          }
        }
        else {
          this.UserApi.presentToast('Please Select Drop Date')
        }
      }
      else {
        this.UserApi.presentToast('Please Enter Pickup Address')
      }
    }
    else {
      this.UserApi.presentToast('Please Select Pickup Date and Time')
    }

  }
  async ShowOutOneway() {
    console.log(this.selectedOnePickupDate);
    console.log(this.pickAdress);
    console.log(this.dropAddress);
    if (this.selectedOnePickupDate != undefined) {
      if (this.pickAdress != undefined) {

        if (this.dropAddress != undefined) {
          let data = {

            "is_female_driver": this.isFemale,
            "pickup_date": this.selectedOnePickupDate,
            "pickup_address": this.pickAdress,
            "destination_address": this.dropAddress,


          }
          console.log(data);
          await this.UserApi.showLoader();
          this.http.post(this.ApiLink + "/search/oneway", data)
            .subscribe((res: any) => {
              this.UserApi.dismiss();
              if (res.status == "error") {
                this.UserApi.presentToast(res.message)
              }
              else {
                let navigationExtras: NavigationExtras = {
                  state: res
                };
                this.router.navigate(['search-result/'], navigationExtras);
              }
              console.log(res);

            })
          // this.router.navigate(['search-result/']);


        }
        else {
          this.UserApi.presentToast('Please Select Drop Address')
        }
      }
      else {
        this.UserApi.presentToast('Please Enter Pickup Address')
      }
    }
    else {
      this.UserApi.presentToast('Please Select Pickup Date and Time')
    }
  }
  async ShowLocal() {
    console.log(this.selectedLocalPickupDate);
    console.log(this.pickAdress);
    if (this.selectedLocalPickupDate != undefined) {
      if (this.pickAdress != undefined) {

        if (this.package != undefined) {
          let data = {
            "pickup_date": this.selectedLocalPickupDate,
            "pickup_address": this.pickAdress,
            "package_id": this.package,
            "is_female_driver": 0

          }
          console.log(data);
          await this.UserApi.showLoader();
          this.http.post(this.ApiLink + "search/local", data)
            .subscribe((res: any) => {
              this.UserApi.dismiss();
              if (res.status == "error") {
                this.UserApi.presentToast(res.message)
              }
              else {
                let navigationExtras: NavigationExtras = {
                  state: res
                };
                this.router.navigate(['search-result/'], navigationExtras);
              }
              console.log(res);
            })

        }
        else {
          this.UserApi.presentToast('Please Select Package')
        }
      }
      else {
        this.UserApi.presentToast('Please Enter Pickup Address')
      }
    }
    else {
      this.UserApi.presentToast('Please Select Pickup Date and Time')
    }
  }
  radioGroupChange(e: any) {

    // this.checked = e.detail.checked;
    console.log(e.detail.checked);
    if (e.detail.checked) {
      this.isFemale = 1
    }
    else {
      this.isFemale = 0
    }
    console.log(this.isFemale);
  }
  radioPackageChange(e: any) {

    console.log(e.detail.value);
    // if (e.detail.checked) {
    //   this.package = 1
    // }
    // else {
    //   this.package = 0
    // }
    this.package = e.detail.value
  }
  UpdateSearchResults(pdr: string) {
    if (pdr === "Pickup") {
      if (this.pickAdress == '') {
        this.autocompletePickupItems = [];
        return;
      }
      this.GoogleAutocomplete.getPlacePredictions({ input: this.pickAdress },
        (predictions: any, status: any) => {
          this.autocompletePickupItems = [];
          if (predictions !== null) {
            this.ngZone.run(() => {
              predictions.forEach((prediction: any) => {
                this.autocompletePickupItems.push(prediction);
                this.showNearbyPickup = true;
                console.log(this.autocompletePickupItems);
              });
            });
          }
        });
    }
    else {
      if (this.dropAddress == '') {
        this.autocompleteDropItems = [];
        return;
      }
      this.GoogleAutocomplete.getPlacePredictions({ input: this.dropAddress },
        (predictions: any, status: any) => {
          this.autocompleteDropItems = [];
          this.ngZone.run(() => {
            if (predictions !== null) {
              predictions.forEach((prediction: any) => {
                this.autocompleteDropItems.push(prediction);
                this.showNearbyDrop = true;
                console.log(this.autocompleteDropItems);
              });
            }
          });
        });
    }

  }
  getDroploc(location: any) {
    this.showNearbyDrop = false;
    console.log(location);
    this.dropAddress = location;
    this.lat = "";
    this.long = "";
  }
  getPickloc(location: any) {
    console.log(location);
    if (location == "nearme") {
      this.checkPermission();
    }
    else {
      this.showNearbyPickup = false;
      console.log(location);
      this.pickAdress = location;
      this.lat = "";
      this.long = "";
    }
  }
  async getPackage() {
    let data = {

    }
    console.log(data);
    await this.UserApi.showLoader();
    this.http.get(this.ApiLink + "/package/get")
      .subscribe((res: any) => {
        console.log(res);
        this.all_packages = res.result;
        this.UserApi.dismiss();
      })
  }
  checkPermission() {
    this.androidPermissions.checkPermission(this.androidPermissions.PERMISSION.ACCESS_COARSE_LOCATION).then(
      result => {
        if (result.hasPermission) {
          this.enableGPS();
          console.log("hasPermission");
        } else {
          this.locationAccPermission();
        }
      },
      error => {
        this.UserApi.presentToast(error);
      }
    );
  }
  locationAccPermission() {
    this.locationAccuracy.canRequest().then((canRequest: boolean) => {
      if (canRequest) {
      } else {
        this.androidPermissions.requestPermission(this.androidPermissions.PERMISSION.ACCESS_COARSE_LOCATION)
          .then(
            () => {
              this.enableGPS();
            },
            error => {
              alert(error)
            }
          );
      }
    });
  }
  enableGPS() {
    this.locationAccuracy.request(this.locationAccuracy.REQUEST_PRIORITY_HIGH_ACCURACY).then(
      () => {
        this.currentLocPosition();

      },
      error => this.UserApi.presentToast(JSON.stringify(error))
    );
  }
  currentLocPosition() {
    Geolocation.getCurrentPosition().then((resp) => {
      this.lat = resp.coords.latitude
      this.long = resp.coords.longitude
      console.log(this.lat);
      console.log(this.long);
      var latlng = this.lat + "," + this.long;
      var url = "https://maps.googleapis.com/maps/api/geocode/json?latlng=" + latlng + "&key=AIzaSyCnBNugCMp-QyR4xkPGX1k_1b28Erl9tXw&sensor=false";
      this.http.get(url)
        .subscribe((res: any) => {
          this.pickAdress = res.results[0].formatted_address
          console.log(res);
          this.showNearbyPickup = false;
        })
    }).catch((error) => {
      this.UserApi.presentToast('Error getting location');
    });
  }
  hideNear(pd: any) {
    if (pd = "Drop") {
      this.showNearbyDrop = false;
    }
    else {
      this.showNearbyPickup = false;
    }
  }
}