import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'booking-selection',
    loadChildren: () => import('./booking-selection/booking-selection-module.module').then(m => m.BookingSelectionModule)
  },
  {
    path: 'booking-confirmation',
    loadChildren: () => import('./booking-confirmation/booking-confirmation-module.module').then(m => m.BookingConfirmationModule)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
