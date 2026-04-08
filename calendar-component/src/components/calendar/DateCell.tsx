"use client";

import React from "react";
import { format } from "date-fns";
import { useCalendarStore } from "@/store/calendarStore";
import {
  isDateInRange,
  isRangeStart,
  isRangeEnd,
  isTodayDate,
  isCurrentMonth,
  createDateRange,
  getRangeCount,
} from "@/lib/dateUtils";
import { getHolidayForDate } from "@/lib/holidays";

interface DateCellProps {
  date: Date;
  currentMonth: Date;
}

export default function DateCell({ date, currentMonth }: DateCellProps) {
  const {
    selectedRange,
    setSelectedRange,
    savedRanges,
    addSavedRange,
    hoveredDate,
    setHoveredDate,
    theme
  } = useCalendarStore();

  const isToday = isTodayDate(date);
  const isOtherMonth = !isCurrentMonth(date, currentMonth);
  const inRange = isDateInRange(date, selectedRange);
  const isStart = isRangeStart(date, selectedRange);
  const isEnd = isRangeEnd(date, selectedRange);

  // Only show holidays for dates in the current month (not filler dates)
  const holiday = !isOtherMonth ? getHolidayForDate(date) : undefined;

  // Calculate how many saved ranges include this date
  const rangeCount = React.useMemo(() => {
    if (isOtherMonth) return 0; // Don't show dots on filler dates
    return getRangeCount(date, savedRanges);
  }, [date, savedRanges, isOtherMonth]);

  // Calculate preview range when start is selected but end is not
  const isInPreviewRange = React.useMemo(() => {
    if (!selectedRange.start || selectedRange.end || !hoveredDate) return false;

    const previewRange = createDateRange(selectedRange.start, hoveredDate);
    return isDateInRange(date, previewRange);
  }, [selectedRange.start, selectedRange.end, hoveredDate, date]);

  const isPreviewStart = React.useMemo(() => {
    if (!selectedRange.start || selectedRange.end || !hoveredDate) return false;
    return isRangeStart(date, createDateRange(selectedRange.start, hoveredDate));
  }, [selectedRange.start, selectedRange.end, hoveredDate, date]);

  const isPreviewEnd = React.useMemo(() => {
    if (!selectedRange.start || selectedRange.end || !hoveredDate) return false;
    return isRangeEnd(date, createDateRange(selectedRange.start, hoveredDate));
  }, [selectedRange.start, selectedRange.end, hoveredDate, date]);

  const handleClick = () => {
    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      // Start new selection
      setSelectedRange({ start: date, end: null });
      setHoveredDate(null);
    } else {
      // Complete selection - add to saved ranges
      const completedRange = createDateRange(selectedRange.start, date);
      if (completedRange.start && completedRange.end) {
        addSavedRange(completedRange);
      }
      setSelectedRange(completedRange);
      setHoveredDate(null);
    }
  };

  const handleMouseEnter = () => {
    if (selectedRange.start && !selectedRange.end && !isOtherMonth) {
      setHoveredDate(date);
    }
  };

  const handleMouseLeave = () => {
    // Keep hovered date for smooth transitions
  };

  const getCellClasses = () => {
    const classes = ["date-cell"];

    if (isToday) classes.push("today");
    if (isOtherMonth) classes.push("other-month");

    // Final selection takes priority
    if (isStart && isEnd) classes.push("selected");
    else if (isStart) classes.push("range-start");
    else if (isEnd) classes.push("range-end");
    else if (inRange) classes.push("in-range");
    // Preview range styling
    else if (isPreviewStart) classes.push("preview-range-start");
    else if (isPreviewEnd) classes.push("preview-range-end");
    else if (isInPreviewRange) classes.push("preview-in-range");

    if (!isOtherMonth) {
      classes.push("hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer");
    }

    return classes.join(" ");
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={getCellClasses()}
      aria-label={`${format(date, "MMMM d, yyyy")}${holiday ? ` - ${holiday.name}` : ""}`}
      type="button"
      style={{
        ...(isStart || isEnd ? { backgroundColor: theme.primary } : {}),
        ...(isToday && !isStart && !isEnd ? { borderColor: theme.primary } : {}),
      }}
    >
      <span className="relative z-10">
        {format(date, "d")}
      </span>
      {holiday && !isOtherMonth && (
        <span
          className="absolute right-0.5 top-0.5 sm:right-1 sm:top-1 text-xs sm:text-sm leading-none"
          title={holiday.name}
          aria-label={holiday.name}
        >
          {holiday.icon}
        </span>
      )}
      
      {/* Range history dots - shown at bottom of cell */}
      {rangeCount > 0 && (
        <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex items-center gap-0.5">
          {/* Show up to 3 dots */}
          {Array.from({ length: Math.min(rangeCount, 3) }).map((_, i) => (
            <div
              key={i}
              className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-blue-500 dark:bg-blue-400"
              title={`${rangeCount} saved range${rangeCount > 1 ? 's' : ''} include${rangeCount === 1 ? 's' : ''} this date`}
            />
          ))}
          {/* Show "+n" if more than 3 ranges */}
          {rangeCount > 3 && (
            <span className="text-[8px] sm:text-[10px] font-bold text-blue-600 dark:text-blue-400 ml-0.5">
              +{rangeCount - 3}
            </span>
          )}
        </div>
      )}
    </button>
  );
}
