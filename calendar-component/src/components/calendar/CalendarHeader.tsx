"use client";

import { useCalendarStore } from "@/store/calendarStore";
import { formatMonthYear, getNextMonth, getPreviousMonth } from "@/lib/dateUtils";
import Button from "@/components/ui/Button";

interface CalendarHeaderProps {
  onMonthChange?: (direction: number) => void;
  currentDisplayMonth?: Date;
}

export default function CalendarHeader({ onMonthChange, currentDisplayMonth }: CalendarHeaderProps) {
  const { 
    currentMonth, 
    setCurrentMonth, 
    clearSelection, 
    clearSavedRanges,
    savedRanges,
    toggleDarkMode, 
    isDarkMode, 
    theme 
  } = useCalendarStore();

  const displayMonth = currentDisplayMonth || currentMonth;

  const handlePrevMonth = () => {
    onMonthChange?.(-1);
  };

  const handleNextMonth = () => {
    onMonthChange?.(1);
  };

  const handleToday = () => {
    setCurrentMonth(new Date());
    clearSelection();
    onMonthChange?.(0);
  };

  const handleClearHistory = () => {
    clearSavedRanges();
  };

  return (
    <div className="mb-4 sm:mb-6 space-y-3 sm:space-y-0 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
      {/* Month Navigation Row */}
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <Button variant="ghost" size="sm" onClick={handlePrevMonth} aria-label="Previous month">
          <svg
            className="h-4 w-4 sm:h-5 sm:w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Button>

        <h2
          className="text-xl font-bold sm:text-2xl md:text-3xl"
          style={{ color: theme.primary }}
        >
          {formatMonthYear(displayMonth)}
        </h2>

        <Button variant="ghost" size="sm" onClick={handleNextMonth} aria-label="Next month">
          <svg
            className="h-4 w-4 sm:h-5 sm:w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Button>
      </div>

      {/* Action Buttons Row */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto">
        <Button variant="outline" size="sm" onClick={handleToday} className="text-xs sm:text-sm px-2 sm:px-3">
          Today
        </Button>
        <Button variant="outline" size="sm" onClick={clearSelection} className="hidden sm:inline-flex text-xs sm:text-sm">
          Clear Selection
        </Button>
        {/* Mobile: Show icon only for Clear Selection */}
        <Button
          variant="outline"
          size="sm"
          onClick={clearSelection}
          className="sm:hidden"
          aria-label="Clear selection"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </Button>
        
        {/* Clear History button - only show if there are saved ranges */}
        {savedRanges.length > 0 && (
          <>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleClearHistory} 
              className="hidden sm:inline-flex text-xs sm:text-sm"
              title={`Clear ${savedRanges.length} saved range${savedRanges.length > 1 ? 's' : ''}`}
            >
              Clear History ({savedRanges.length})
            </Button>
            {/* Mobile: Show icon only for Clear History */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearHistory}
              className="sm:hidden"
              aria-label={`Clear ${savedRanges.length} saved ranges`}
              title={`Clear ${savedRanges.length} saved range${savedRanges.length > 1 ? 's' : ''}`}
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </Button>
          </>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleDarkMode}
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? (
            <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          ) : (
            <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          )}
        </Button>
      </div>
    </div>
  );
}
