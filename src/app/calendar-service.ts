import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { TimeSlot } from './model/time-slot.model';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {

  getAvailableSlots(date: Date): Observable<TimeSlot[]> {

    return of(
      [0, 1, 2, 3, 4, 5]
        .map(i => new TimeSlot(
          new Date(date.getFullYear(), date.getMonth(), date.getDate(), 9 + i, 0),
          new Date(date.getFullYear(), date.getMonth(), date.getDate(), 10 + i, 0),
          date.getDate() % 2 === 0
        )))
      .pipe(delay(200));
  }

}
