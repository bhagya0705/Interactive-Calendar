"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCalendarStore } from "@/store/calendarStore";
import { getMonthData, WEEKDAY_LABELS } from "@/lib/dateUtils";
import DateCell from "./DateCell";

export default function CalendarGrid() {
  const { currentMonth } = useCalendarStore();
  const monthData = getMonthData(currentMonth);

  return (
    <div className="w-full">
      {/* Weekday Headers */}
      <div className="mb-1.5 sm:mb-2 grid grid-cols-7 gap-1 sm:gap-2">
        {WEEKDAY_LABELS.map((day) => (
          <div
            key={day}
            className="flex h-8 sm:h-10 items-center justify-center text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-400"
          >
            {/* Show abbreviated weekday on mobile (S M T), full on larger screens */}
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{day.charAt(0)}</span>
          </div>
        ))}
      </div>

      {/* Date Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${monthData.year}-${monthData.month}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="grid gap-1 sm:gap-2"
        >
          {monthData.weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7 gap-1 sm:gap-2">
              {week.map((date) => (
                <DateCell key={date.toISOString()} date={date} currentMonth={currentMonth} />
              ))}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
