import { Component, Input, OnInit } from '@angular/core';
import { Booking } from '../model/booking.model';

@Component({
  selector: 'app-booking-view',
  templateUrl: 'booking-view.component.html',
  styleUrls: ['booking-view.component.scss'],
  standalone: false
})
export class BookingViewComponent  implements OnInit {
  
  @Input() booking!: Booking;

  constructor() { }

  ngOnInit() {}

}
