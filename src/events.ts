export type CampusEvent = {
  id: string;
  title: string;
  place: string;
  date: string;
};

export const EVENTS: CampusEvent[] = [
  { id: "e1", title: "Hackathon Kick-off", place: "Amphitheatre A", date: "Mon 8 Dec, 18:00" },
  { id: "e2", title: "Career Fair", place: "Main Hall", date: "Wed 10 Dec, 10:00" },
  { id: "e3", title: "Robotics Club Demo", place: "Lab B2", date: "Fri 12 Dec, 15:30" },
];

export function findEvent(id: unknown): CampusEvent | undefined {
  if (typeof id !== "string" || !/^e\d{1,4}$/.test(id)) {
    return undefined;
  }
  return EVENTS.find((event) => event.id === id);
}
