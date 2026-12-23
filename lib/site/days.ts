/** US holidays we don't take calls on, with the weekday they're observed when they land on a weekend. */
function isHoliday(d: Date) {
  const is = (day: Date, month: number, date: number) => day.getMonth() === month && day.getDate() === date;
  const fixed = (day: Date) => is(day, 0, 1) || is(day, 6, 4) || is(day, 11, 25);
  const shift = (n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const month = d.getMonth(), date = d.getDate(), weekday = d.getDay();
  return fixed(d)
    || (weekday === 5 && fixed(shift(1))) || (weekday === 1 && fixed(shift(-1)))
    || (month === 4 && weekday === 1 && date > 24) // Memorial Day
    || (month === 8 && weekday === 1 && date < 8) // Labor Day
    || (month === 10 && weekday === 4 && date > 21 && date < 29); // Thanksgiving
}

/** The next five working days a call can happen. The first one is skipped, because we promise to confirm within one business day. */
export function callDays(from = new Date()): Date[] {
  const days: Date[] = [], d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (days.length < 6) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 && !isHoliday(d)) days.push(new Date(d));
  }
  return days.slice(1);
}
