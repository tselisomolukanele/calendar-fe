import { Component, ViewChild } from '@angular/core';
import { CalendarService } from '../calendar-service';
import { IonModal, LoadingController } from '@ionic/angular';
import { TimeSlot } from '../model/time-slot.model';
import { Event } from '../model/event.model';
import { Booking } from '../model/booking.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-tab',
  templateUrl: 'booking-tab.page.html',
  styleUrls: ['booking-tab.page.scss'],
  standalone: false,
})
export class BookingTabPage {
  selectedDate: string = '';
  booking: Booking | null = null;
  event: Event = new Event(
    'Checkup Appointment',
    60,
    'dr.mokoena@drsrus.com', 
    '123 Health St, Wellness City',
    'Please arrive 15 minutes early.'
  );
  guest: string = '';
  availableSlots: TimeSlot[] = [];
  @ViewChild(IonModal) modal!: IonModal;
  isModalOpen = false;

  constructor(
    private calendarService: CalendarService,
    private loadingCtrl: LoadingController,
    private router: Router
  ) { }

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

  modalDismissed() {
    this.isModalOpen = false;
  }

  cancel() {
    this.modal.dismiss();
  }

  confirm() {
    this.modal.dismiss();
    this.router.navigate(['/booking-confirmation'], { state: { booking: this.booking } });
  }

  openModal(event: Event, slot: TimeSlot, guest: string) {
    this.booking = new Booking(event, slot, guest);
    this.isModalOpen = true;
  }

}
