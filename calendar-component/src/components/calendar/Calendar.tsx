"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCalendarStore } from "@/store/calendarStore";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import HeroImage from "@/components/hero/HeroImage";
import NotesSection from "@/components/notes/NotesSection";
import Card from "@/components/ui/Card";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { usePageTurnSound } from "@/hooks/usePageTurnSound";
import { Note } from "@/types/calendar";
import { getMonthTheme } from "@/lib/monthThemes";
import { getNextMonth, getPreviousMonth } from "@/lib/dateUtils";

export default function Calendar() {
  const { notes, isDarkMode, currentMonth: storeMonth, setCurrentMonth, setTheme } = useCalendarStore();
  const [storedNotes, setStoredNotes] = useLocalStorage<Note[]>("calendar-notes", []);

  // Local state for animation control
  const [displayMonth, setDisplayMonth] = useState(storeMonth);
  const [direction, setDirection] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [previousMonth, setPreviousMonth] = useState<number>(storeMonth.getMonth());
  const playPageTurn = usePageTurnSound();

  // Custom month change handler with delayed state update
  const handleMonthChange = useCallback((dir: number) => {
    if (isAnimating) return; // Prevent multiple clicks during animation

    // Handle "Today" button (dir === 0) - immediate update, no animation delay
    if (dir === 0) {
      setDirection(0);
      setDisplayMonth(storeMonth);
      return;
    }

    setIsAnimating(true);
    setDirection(dir);

    // Start animation first for next/previous
    setTimeout(() => {
      // Update the actual month AFTER animation starts (100ms delay)
      const newMonth = dir > 0 ? getNextMonth(storeMonth) : getPreviousMonth(storeMonth);
      setCurrentMonth(newMonth);

      // Update display month after a total of 300ms (so animation is well underway)
      setTimeout(() => {
        setDisplayMonth(newMonth);
        setIsAnimating(false);
      }, 200);
    }, 100);
  }, [isAnimating, storeMonth, setCurrentMonth]);

  // Sync displayMonth with storeMonth on "Today" button
  useEffect(() => {
    if (!isAnimating && storeMonth.getTime() !== displayMonth.getTime()) {
      setDisplayMonth(storeMonth);
    }
  }, [storeMonth, displayMonth, isAnimating]);

  // Play sound only when month actually changes
  useEffect(() => {
    const currentMonthNum = displayMonth.getMonth();
    if (currentMonthNum !== previousMonth && direction !== 0) {
      playPageTurn();
      setPreviousMonth(currentMonthNum);
    }
  }, [displayMonth, direction, previousMonth, playPageTurn]);

  // Apply month theme
  useEffect(() => {
    const monthTheme = getMonthTheme(displayMonth.getMonth());
    setTheme({
      primary: monthTheme.primary,
      secondary: monthTheme.secondary,
      accent: monthTheme.accent,
      background: "#ffffff",
      foreground: "#1f2937",
    });
  }, [displayMonth, setTheme]);

  // Load notes from localStorage on mount
  useEffect(() => {
    if (storedNotes.length > 0) {
      storedNotes.forEach((note) => {
        useCalendarStore.getState().addNote({
          ...note,
          dateRange: {
            start: note.dateRange.start ? new Date(note.dateRange.start) : null,
            end: note.dateRange.end ? new Date(note.dateRange.end) : null,
          },
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt),
        });
      });
    }
  }, []);

  // Save notes to localStorage when they change
  useEffect(() => {
    setStoredNotes(notes);
  }, [notes, setStoredNotes]);

  // Apply dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const monthTheme = getMonthTheme(displayMonth.getMonth());

  return (
    <div className="grid gap-4 lg:gap-6 grid-cols-1 lg:grid-cols-3">
      {/* Hero Image Section - Now visible on all screens */}
      <div className="lg:col-span-1 order-1 lg:order-1">
        <HeroImage />
      </div>

      {/* Calendar Section with Spiral Binding */}
      <div className="lg:col-span-2 order-2 lg:order-2">
        {/* Spiral Binding - Responsive hole count using CSS */}
        <div className="relative mb-3 md:mb-4">
          <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 pb-2 md:pb-3 px-2">
            {/* Show fewer holes on mobile (12), more on tablet (16), most on desktop (20) */}
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 rounded-full border-2 border-gray-400 bg-gray-100 shadow-sm dark:border-gray-500 dark:bg-gray-600 flex-shrink-0 ${i >= 12 ? 'hidden sm:block' : ''
                  } ${i >= 16 ? 'hidden md:block' : ''
                  }`}
                style={{
                  boxShadow: "inset 0 1px 2px rgba(0,0,0,0.2), 0 1px 1px rgba(0,0,0,0.1)",
                }}
              />
            ))}
          </div>
          <div className="absolute left-0 right-0 top-0.5 sm:top-1 md:top-1.5 h-px bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600" />
        </div>

        {/* Calendar Card with Month Theme Background */}
        <Card
          shadow="xl"
          className="calendar-shadow overflow-hidden relative p-3 sm:p-4 md:p-6"
          style={{
            perspective: "1200px",
            perspectiveOrigin: "50% 0%",
            backgroundColor: monthTheme.primary + "15", // 15% opacity
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={displayMonth.toISOString()}
              initial={{
                rotateX: direction > 0 ? -120 : direction < 0 ? 120 : 0,
                z: 0,
                y: direction > 0 ? -100 : direction < 0 ? 100 : 0,
                opacity: 0,
                boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
              }}
              animate={{
                rotateX: 0,
                z: 0,
                y: 0,
                opacity: 1,
                boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
              }}
              exit={direction !== 0 ? {
                // Keyframe animation sequence: lift forward → fold backward → disappear
                rotateX: [0, -20, -120],
                z: [0, 80, 0],
                y: [0, -20, -100],
                opacity: [1, 0.9, 0],
                boxShadow: [
                  "0 10px 40px rgba(0,0,0,0.2)",
                  "0 30px 100px rgba(0,0,0,0.5)",
                  "0 5px 20px rgba(0,0,0,0.1)",
                ],
              } : {
                opacity: 0,
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
                times: direction !== 0 ? [0, 0.3, 1] : undefined, // Keyframe timing: 0%=start, 30%=lifted, 100%=gone
              }}
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "top center",
              }}
            >
              <CalendarHeader
                onMonthChange={handleMonthChange}
                currentDisplayMonth={displayMonth}
              />
              <CalendarGrid />

              {/* Month Name Watermark - Responsive size */}
              <div
                className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 md:bottom-4 md:right-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold opacity-5 pointer-events-none select-none"
                style={{ color: monthTheme.primary }}
              >
                {monthTheme.name.slice(0, 3).toUpperCase()}
              </div>
            </motion.div>
          </AnimatePresence>
        </Card>

        {/* Notes Section */}
        <div className="mt-6">
          <NotesSection />
        </div>
      </div>
    </div>
  );
}
