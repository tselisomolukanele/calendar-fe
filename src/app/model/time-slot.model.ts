export class TimeSlot {
  static fromJson(json: any): TimeSlot {
    return new TimeSlot(json.startTime, json.endTime, json.available);
  }
 
 constructor(
   public startTime: Date,
   public endTime: Date,
   public available: boolean
 ) {}
}