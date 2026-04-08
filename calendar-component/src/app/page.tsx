"use client";

import Calendar from "@/components/calendar/Calendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 p-3 sm:p-4 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 md:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 sm:mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl md:text-4xl lg:text-5xl">
            Interactive Wall Calendar
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Select date ranges and add notes to organize your schedule
          </p>
        </header>
        <Calendar />
      </div>
    </main>
  );
}
