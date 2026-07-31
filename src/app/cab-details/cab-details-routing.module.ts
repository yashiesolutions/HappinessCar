import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CabDetailsPage } from './cab-details.page';

const routes: Routes = [
  {
    path: '',
    component: CabDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CabDetailsPageRoutingModule {}
