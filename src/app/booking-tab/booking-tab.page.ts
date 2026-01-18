import { Component } from '@angular/core';
import { CalendarService } from '../calendar-service';
import { LoadingController } from '@ionic/angular';
import { TimeSlot } from '../model/time-slot.model';

@Component({
  selector: 'app-booking-tab',
  templateUrl: 'booking-tab.page.html',
  styleUrls: ['booking-tab.page.scss'],
  standalone: false,
})
export class BookingTabPage {
  selectedDate: string = '';
  availableSlots: TimeSlot[] = [];

  async updateSlots(date: Date) {
     const loading = await this.loadingCtrl.create({
      message: 'Please wait...',
      spinner: 'crescent',
      showBackdrop: true,
      translucent: true,
    });

    await loading.present();

    this.calendarService.getAvailableSlots(date)
      .subscribe({
        next: (slots: TimeSlot[]) => this.availableSlots = slots,
        error: (err: any) => console.error('Error fetching slots', err),
        complete: () => loading.dismiss()
      });
  }

  async onDateChange(event: any) {
    await this.updateSlots(new Date(event.detail.value));
  }

  constructor(
    private calendarService: CalendarService,
    private loadingCtrl: LoadingController
  ) { }

}
