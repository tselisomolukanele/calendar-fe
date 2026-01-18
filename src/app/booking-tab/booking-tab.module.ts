import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingTabPage } from './booking-tab.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { BookingTabPageRoutingModule } from './booking-tab-routing.module';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    BookingTabPageRoutingModule
  ],
  declarations: [BookingTabPage]
})
export class BookingTabPageModule {}
