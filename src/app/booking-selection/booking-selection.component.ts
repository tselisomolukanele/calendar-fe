import { Component, OnInit, ViewChild } from '@angular/core';
import { Booking } from '../model/booking.model';
import { Event } from '../model/event.model';
import { TimeSlot } from '../model/time-slot.model';
import { IonModal, LoadingController, IonToast } from '@ionic/angular';
import { CalendarService } from '../calendar-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-selection',
  templateUrl: './booking-selection.component.html',
  styleUrls: ['./booking-selection.component.scss'],
  standalone: false
})
export class BookingSelectionComponent implements OnInit {

selectedDate: string = '';
  booking: Booking | null = null;
  event: Event | null = null;
  guest: string = '';
  availableSlots: TimeSlot[] = [];
  availableEvents: Event[] = [];
  @ViewChild(IonModal) modal!: IonModal;
  isModalOpen = false;
  isToastOpen = false;

  constructor(
    private calendarService: CalendarService,
    private loadingCtrl: LoadingController,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.updateEvents();
  }

    async updateEvents() {
      const loading = await this.loadingCtrl.create({
      message: 'Please wait...',
      spinner: 'crescent',
      showBackdrop: true,
      translucent: true,
    });

    await loading.present();

    this.calendarService.getEvents()
      .subscribe({
        next: (events: Event[]) => this.availableEvents = events,
        error: (err: any) => console.error('Error fetching events', err),
        complete: () => loading.dismiss()
      });
    }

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
    this.booking != null ? this.calendarService.requestBooking(this.booking).subscribe() : null;
    this.router.navigate(['/booking-confirmation'], { state: { booking: this.booking } });
  }

  openModal(event: Event, slot: TimeSlot, guest: string) {
    if(!slot.available) {
      return;
    }
    
        const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(!guest || !emailRegex.test(guest)) {
      this.setOpen(true);
      return;
    }

    this.booking = new Booking(0, event, slot, guest);
    this.isModalOpen = true;
  }

  setOpen(isOpen: boolean) {
    this.isToastOpen = isOpen;
  }

}
