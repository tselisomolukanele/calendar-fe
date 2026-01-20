import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { BookingSelectionRoutingModule } from './booking-selection-routing.module';
import { BookingSelectionComponent } from './booking-selection.component';
import { BookingViewModule } from '../booking-view/booking-view-module';



@NgModule({
  declarations: [BookingSelectionComponent],
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    BookingViewModule,
    BookingSelectionRoutingModule,
  ]
})
export class BookingSelectionModule { }
