import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { TimeSlot } from './model/time-slot.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  private calendarBaseUrl = 'http://localhost:8000/calendar';

  constructor(private http: HttpClient) {}

  getAvailableSlots(date: Date): Observable<TimeSlot[]> {

    return this.http.get<any[]>(`${this.calendarBaseUrl}/api/slots?date=${date.toISOString()}`)
    .pipe(
      map((responseJson: any[]) => responseJson.map((slotJson: any) => TimeSlot.fromJson(slotJson)))
    );  
  }

}
