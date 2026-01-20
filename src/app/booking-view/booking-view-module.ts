import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingViewComponent } from './booking-view.component';
import { IonicModule } from '@ionic/angular';

@NgModule({
  declarations: [BookingViewComponent],
  imports: [
    IonicModule,
    CommonModule
  ],
  exports: [BookingViewComponent]
})
export class BookingViewModule { }
