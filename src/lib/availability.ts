export const TIME_SLOTS = [
  "8:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
] as const;

export const BOOKING_WINDOW_DAYS = 21;

// One crew, one job per slot. Closed Sundays for scheduled (non-emergency) work.
export function isBookableDay(date: Date): boolean {
  return date.getDay() !== 0;
}

export function nextBookableDays(count: number, from: Date = new Date()): Date[] {
  const days: Date[] = [];
  const cursor = new Date(from);
  cursor.setHours(0, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1); // start tomorrow, not same-day scheduled slots

  while (days.length < count) {
    if (isBookableDay(cursor)) {
      days.push(new Date(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}
