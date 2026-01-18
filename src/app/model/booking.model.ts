import { Event } from "./event.model";
import { TimeSlot } from "./time-slot.model";

export class Booking {  
    constructor(
        public event: Event, 
        public timeSlot: TimeSlot,
        public guest: string)
    {}
}