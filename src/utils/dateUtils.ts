import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
  isWithinInterval,
  isBefore,
  isAfter,
  getYear,
  getMonth,
} from "date-fns";

/**
 * Get all days to display in a calendar month grid.
 * Includes days from previous/next months to fill the grid.
 */
export function getCalendarDays(date: Date): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
}

/** Get shortened day names starting from Sunday */
export function getDayNames(): string[] {
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
}

/** Format a date for display in the header */
export function formatMonthYear(date: Date): string {
  return format(date, "MMMM yyyy");
}

/** Format a date for a day cell */
export function formatDay(date: Date): string {
  return format(date, "d");
}

/** Format date as a key for storage (YYYY-MM-DD) */
export function formatDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

/** Format date for display in notes */
export function formatDateDisplay(date: Date): string {
  return format(date, "MMM d, yyyy");
}

/** Format a short date */
export function formatShortDate(date: Date): string {
  return format(date, "MMM d");
}

/** Check if a date falls within a range (inclusive) */
export function isInRange(
  date: Date,
  start: Date | null,
  end: Date | null
): boolean {
  if (!start || !end) return false;
  const rangeStart = isBefore(start, end) ? start : end;
  const rangeEnd = isAfter(start, end) ? start : end;
  return isWithinInterval(date, { start: rangeStart, end: rangeEnd });
}

/** Check if date is the range start */
export function isRangeStart(date: Date, start: Date | null): boolean {
  if (!start) return false;
  return isSameDay(date, start);
}

/** Check if date is the range end */
export function isRangeEnd(date: Date, end: Date | null): boolean {
  if (!end) return false;
  return isSameDay(date, end);
}

/** Get the next month */
export function getNextMonth(date: Date): Date {
  return addMonths(date, 1);
}

/** Get the previous month */
export function getPrevMonth(date: Date): Date {
  return subMonths(date, 1);
}

/** Re-exports for convenience */
export { isSameDay, isSameMonth, isToday, isBefore, getYear, getMonth, format };

/**
 * Static holiday data (US holidays).
 * Keys are "MM-DD" format.
 */
export const HOLIDAYS: Record<string, string> = {
  "01-01": "New Year's Day",
  "01-26": "Republic Day",
  "02-14": "Valentine's Day",
  "03-17": "St. Patrick's Day",
  "04-01": "April Fools' Day",
  "05-01": "May Day",
  "07-04": "Independence Day (US)",
  "08-15": "Independence Day (India)",
  "10-02": "Gandhi Jayanti",
  "10-31": "Halloween",
  "11-14": "Children's Day",
  "12-25": "Christmas",
  "12-31": "New Year's Eve",
};

/** Get holiday name for a date, if any */
export function getHoliday(date: Date): string | null {
  const key = format(date, "MM-dd");
  return HOLIDAYS[key] || null;
}

/** Get all dates in a range as date keys */
export function getRangeDateKeys(
  start: Date | null,
  end: Date | null
): string[] {
  if (!start) return [];
  if (!end) return [formatDateKey(start)];

  const rangeStart = isBefore(start, end) ? start : end;
  const rangeEnd = isAfter(start, end) ? start : end;

  return eachDayOfInterval({ start: rangeStart, end: rangeEnd }).map(
    formatDateKey
  );
}
