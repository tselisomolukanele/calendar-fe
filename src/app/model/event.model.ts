export class Event {

  static fromJson(json: any): Event {
    return new Event(json.id, json.title, json.duration, json.host, json.location, json.notes);
  }

  constructor(
    public id: number,
    public title: string,
    public duration: number,
    public host: string,
    public location: string,
    public notes: string
  ) { }
}