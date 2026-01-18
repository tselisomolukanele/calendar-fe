import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { TimeSlot } from './model/time-slot.model';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {

  getAvailableSlots(value: Date): Observable<TimeSlot[]> {
    return of([
      new TimeSlot('09:00 AM', value.getDate() % 2 === 0),
      new TimeSlot('10:00 AM', value.getDate() % 2 === 0),
      new TimeSlot('11:00 AM', value.getDate() % 2 === 0),
      new TimeSlot('01:00 PM', value.getDate() % 2 === 0),
      new TimeSlot('02:00 PM', value.getDate() % 2 === 0),
      new TimeSlot('03:00 PM', value.getDate() % 2 === 0),
    ])
    .pipe(delay(200));;
  }
  
}
