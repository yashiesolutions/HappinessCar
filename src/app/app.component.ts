import { Component } from '@angular/core';
import { UserApiService } from '../app/Api/user-api.service';
import { Storage } from '@ionic/storage';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Platform, MenuController } from '@ionic/angular';
import { DatePipe } from '@angular/common';
import { Share } from '@capacitor/share';
// import { OneSignal } from '@awesome-cordova-plugins/onesignal/ngx';
import OneSignal from 'onesignal-cordova-plugin';
import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  loggedIn: boolean = false;
  ApiLink: any;
  HappinessuserLoginInfo: any;
  username: any;
  constructor(
    private socialSharing: SocialSharing,
    public platform: Platform,
    private UserApi: UserApiService,
    public storage: Storage,
    private menuCtrl: MenuController
  ) {
    this.ApiLink = UserApi.init();
    UserApi.ngOnInit();
    this.UserApi.userLggedIn().subscribe((res) => {
      console.log('suscribed to userLggedIn');
      this.storage
        .get('HappinessuserLoginInfo')
        .then((HappinessuserLoginInfo: any) => {
          this.HappinessuserLoginInfo = HappinessuserLoginInfo;
          if (HappinessuserLoginInfo != null) {
            console.log('User logged in...');
            console.log(HappinessuserLoginInfo);
            this.loggedIn = true;
            this.username = HappinessuserLoginInfo.user_name;
          } else {
            console.log('User not logged in...');
            this.loggedIn = false;
          }
        });
    });
    this.initializeApp();
  }

  closeMenu() {
    this.menuCtrl.close();
  }

  AppShare() {
    this.closeMenu();
    menubar;
    this.socialSharing.share(
      'Download HCR Online App',
      '',
      '',
      'https://play.google.com/store/apps/details?id=com.speedo.dhanonline'
    );
  }
  logout() {
    this.storage.remove('HappinessuserLoginInfo').then(() => {
      this.loggedIn = false;
      console.log('logged out');
      this.UserApi.presentToast('You have logged out Successfully..');
      this.username = '';
    });
    this.UserApi.userLoggedOut();
  }
  initializeApp() {
    this.platform.ready().then(() => {
      StatusBar.setBackgroundColor({ color: '#19a8a6' });
      // const showStatusBar = async () => {
      //   await StatusBar.show();
      // };
      // this.OneSignalInit();
    });
  }

  openPlayStore() {
    this.closeMenu();
    window.open(
      'https://play.google.com/store/apps/details?id=com.invictus.happiness',
      '_blank'
    );
  }

  // OneSignalInit(): void {
  //   // Uncomment to set OneSignal device logging to VERBOSE
  //   // OneSignal.setLogLevel(6, 0);

  //   // NOTE: Update the setAppId value below with your OneSignal AppId.
  //   OneSignal.setAppId("229a01bb-9f20-4b96-9c6c-024cee560099"); //api keys for MK online
  //   OneSignal.setNotificationOpenedHandler(function (jsonData) {
  //     console.log('notificationOpenedCallback: ' + JSON.stringify(jsonData));
  //   });

  //   // Prompts the user for notification permissions.
  //   //    * Since this shows a generic native prompt, we recommend instead using an In-App Message to prompt for notification permission (See step 7) to better communicate to your users what notifications they will get.
  //   OneSignal.promptForPushNotificationsWithUserResponse(function (accepted) {
  //     console.log("User accepted notifications: " + accepted);
  //   });
  // }
  ngOnInit() {
    // StatusBar.setOverlaysWebView({ overlay: true });
  }
}
