import { Component, OnInit } from '@angular/core';
import { Booking } from '../model/booking.model';
import { Event } from '../model/event.model';
import { TimeSlot } from '../model/time-slot.model';
import { ActivatedRoute } from '@angular/router';
import { CalendarService } from '../calendar-service';

@Component({
  selector: 'app-booking-confirmation',
  templateUrl: 'booking-confirmation.component.html',
  styleUrls: ['booking-confirmation.component.scss'],
  standalone: false,
})
export class BookingConfirmationComponent  implements OnInit {

  booking: Booking = new Booking(0,
    new Event(0, 'Sample Event', 60, 'John Doe', 'Conference Room A', 'Bring projector'),
    new TimeSlot(new Date(), new Date(new Date().getTime() + 60 * 60000), true),
    'guest@gmail.com'
  );

  constructor(
    private route: ActivatedRoute,
  private calendarService: CalendarService) { }

  ngOnInit() {

    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam && /^\d+$/.test(idParam)) {
      this.calendarService.getBookedEventById(idParam).subscribe(booking => {
        this.booking = booking;
      });
    }

    this.booking = history.state.booking;
  }

}
