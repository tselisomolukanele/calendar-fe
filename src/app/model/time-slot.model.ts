export class TimeSlot {
 constructor(
   public startTime: Date,
   public endTime: Date,
   public available: boolean
 ) {}
}