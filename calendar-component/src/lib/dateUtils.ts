import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  addMonths,
  subMonths,
  isToday,
  isBefore,
  isAfter,
} from "date-fns";
import { MonthData, DateRange } from "@/types/calendar";

export function getMonthData(date: Date): MonthData {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const weeks: Date[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return {
    year: date.getFullYear(),
    month: date.getMonth(),
    weeks,
  };
}

export function isDateInRange(date: Date, range: DateRange): boolean {
  if (!range.start || !range.end) return false;
  return isWithinInterval(date, { start: range.start, end: range.end });
}

export function isRangeStart(date: Date, range: DateRange): boolean {
  return range.start ? isSameDay(date, range.start) : false;
}

export function isRangeEnd(date: Date, range: DateRange): boolean {
  return range.end ? isSameDay(date, range.end) : false;
}

export function formatMonthYear(date: Date): string {
  return format(date, "MMMM yyyy");
}

export function formatShortDate(date: Date): string {
  return format(date, "MMM d, yyyy");
}

export function getNextMonth(date: Date): Date {
  return addMonths(date, 1);
}

export function getPreviousMonth(date: Date): Date {
  return subMonths(date, 1);
}

export function isTodayDate(date: Date): boolean {
  return isToday(date);
}

export function isCurrentMonth(date: Date, currentMonth: Date): boolean {
  return isSameMonth(date, currentMonth);
}

export function createDateRange(start: Date | null, end: Date | null): DateRange {
  if (!start) return { start: null, end: null };
  if (!end) return { start, end: null };

  // Ensure start is before end
  if (isBefore(end, start)) {
    return { start: end, end: start };
  }

  return { start, end };
}

/**
 * Count how many saved ranges include the given date
 * @param date - The date to check
 * @param ranges - Array of saved date ranges
 * @returns Number of ranges that include this date
 */
export function getRangeCount(date: Date, ranges: DateRange[]): number {
  return ranges.filter((range) => {
    if (!range.start || !range.end) return false;
    return isWithinInterval(date, { start: range.start, end: range.end });
  }).length;
}

export const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
