import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookingSelectionComponent } from './booking-selection.component';

const routes: Routes = [
  {
    path: '',
    component: BookingSelectionComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookingSelectionRoutingModule {}