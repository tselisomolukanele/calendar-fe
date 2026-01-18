import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingTabPage } from './booking-tab.page';

import { BookingTabPageRoutingModule } from './booking-tab-routing.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    BookingTabPageRoutingModule
  ],
  declarations: [BookingTabPage]
})
export class BookingTabPageModule {}
