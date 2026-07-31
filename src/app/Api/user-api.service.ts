import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoadingController, ModalController, ToastController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { BehaviorSubject, Observable } from "rxjs";
import { NetworkErrorPage } from '../network-error/network-error.page';
import { Network } from '@capacitor/network';

@Injectable({
  providedIn: 'root'
})
export class UserApiService {
  private loggedIn = new BehaviorSubject(false);
  UserApi: any;
  isLoading: boolean = false;
  appVerifier: any;
  confirmationResult: any;
  msgStatus: string = "success";
  Cstatus: any;
  loading: any;

  constructor(private modalCtrl: ModalController, public toastCtrl: ToastController, public http: HttpClient, public storage: Storage, public loadingCtrl: LoadingController,) {
    this.ngOnInit();
    this.UserApi = "https://happinesscarrental.com/admin/"
  }

  init() {
    return this.UserApi;
  }


  async showLoader() {
    await this.loadingCtrl.create({
      cssClass: 'my-loader',
      message: 'Please wait...',
      duration: 5000,
      mode: 'ios',
      spinner: 'lines',
    }).then(a => {
      a.present().then(() => {
        this.loading = a;
        console.log('loader presented');
      });
    });
  }

  dismiss() {
    this.loadingCtrl.dismiss().then(() => console.log('loader dismissed'));
  }
  updateLogin() {
    const newstatus = true;
    this.loggedIn.next(newstatus);
  }
  userLggedIn(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }
  userLoggedOut() {
    const newstatus = false;
    this.loggedIn.next(newstatus);
    // console.log(this.loggedIn.asObservable())
    return this.loggedIn.asObservable();
  }
  async ngOnInit() {
    await this.storage.create();
  }
  async presentToast(msg: any) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      cssClass: 'my-toast',
      mode: 'ios'
    });
    toast.present();
  }
  con() {
    let Cstatus = ''
    Network.addListener('networkStatusChange', status => {
      console.log('Network status changed', status);
      this.GetNetwork();
    });



  }
  async GetNetwork() {
    this.Cstatus = await Network.getStatus();
    console.log(this.Cstatus);
    if (this.Cstatus.connected == true) {
      this.modalCtrl.dismiss();
      console.log('Network status connected');
    }
    else {
      this.dismiss();
      this.presentModal();
      console.log('Network status dismissed');
    }
  }
  // const logCurrentNetworkStatus = async () => {
  //   const status = await Network.getStatus();

  //   console.log('Network status:', status);
  // };
  async presentModal() {
    const modal = await this.modalCtrl.create({
      component: NetworkErrorPage,
      cssClass: 'booking-status',
      componentProps: {
      },
      presentingElement: await this.modalCtrl.getTop()
    })
    await modal.present();
    await modal.onWillDismiss().then((result) => {
      console.log('result :>> ', result);
      window.location.reload();
    }).catch((err) => {
      console.log('err :>> ', err);
    });
  }

}
