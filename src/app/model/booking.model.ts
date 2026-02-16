import { Event } from "./event.model";
import { TimeSlot } from "./time-slot.model";

export class Booking {
    static fromJson(json: any): Booking {
        return new Booking(
            json.id,
            Event.fromJson(json.event),
            TimeSlot.fromJson(json.timeSlot),
            json.guest);
    }
    constructor(
        public id: number,
        public event: Event,
        public timeSlot: TimeSlot,
        public guest: string) { }
}