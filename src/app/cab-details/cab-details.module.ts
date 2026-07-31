import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CabDetailsPageRoutingModule } from './cab-details-routing.module';

import { CabDetailsPage } from './cab-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CabDetailsPageRoutingModule
  ],
  declarations: [CabDetailsPage]
})
export class CabDetailsPageModule {}
