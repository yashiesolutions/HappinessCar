import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { MaterialModule } from '../material.module';
import { LoginPageRoutingModule } from './login-routing.module';
import { NgOtpInputModule } from 'ng-otp-input';
import { LoginPage } from './login.page';
import { SwiperModule } from 'swiper/angular';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    LoginPageRoutingModule,
    MaterialModule,
    NgOtpInputModule,
    SwiperModule
  ],
  declarations: [LoginPage]
})
export class LoginPageModule { }
