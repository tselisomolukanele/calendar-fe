import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { TimeSlot } from './model/time-slot.model';
import { Event } from './model/event.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Booking } from './model/booking.model';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  private calendarBaseUrl = 'http://localhost:8000/calendar';

  constructor(private http: HttpClient) { }

  getAvailableSlots(date: Date): Observable<TimeSlot[]> {

    return this.http.get<any[]>(`${this.calendarBaseUrl}/api/slots?date=${date.toISOString()}`)
      .pipe(
        map((responseJson: any[]) => responseJson.map((slotJson: any) => TimeSlot.fromJson(slotJson)))
      );
  }

  requestBooking(booking: Booking): Observable<any> {

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<any[]>(
      `${this.calendarBaseUrl}/api/booked-event`,
      { event_id: booking.event.id, 
        start_time: booking.timeSlot.startTime, 
        guest: booking.guest 
      },
      { headers: headers }
    );
  }

    getEvents(): Observable<Event[]> {

    return this.http.get<any[]>(
      `${this.calendarBaseUrl}/api/event`
    ).pipe(
        map((responseJson: any[]) => responseJson.map((eventJson: any) => Event.fromJson(eventJson)))
      );
  }

  getBookedEventById(id: string): Observable<Booking> {

    return this.http.get<any>(
      `${this.calendarBaseUrl}/api/booked-event/${id}`
    ).pipe(
        map((bookingJson: any) => Booking.fromJson(bookingJson))
      );
  }

}
