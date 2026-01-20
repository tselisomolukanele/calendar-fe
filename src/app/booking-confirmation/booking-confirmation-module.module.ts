import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingConfirmationComponent } from './booking-confirmation.component';
import { IonicModule } from '@ionic/angular';
import { BookingConfirmationRoutingModule } from './booking-confirmation-routing.module';
import { BookingViewComponent } from '../booking-view/booking-view.component';
import { BookingViewModule } from '../booking-view/booking-view-module';

@NgModule({
  declarations: [BookingConfirmationComponent],
  imports: [
    IonicModule,
    BookingViewModule,
    CommonModule,
    BookingConfirmationRoutingModule
  ]
})
export class BookingConfirmationModule { }
