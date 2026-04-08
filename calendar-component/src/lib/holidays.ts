import { format } from "date-fns";

/**
 * Holiday data structure with string-based date keys (YYYY-MM-DD)
 * This ensures exact date matching without timezone or off-by-one errors
 */
export interface HolidayInfo {
  name: string;
  icon?: string;
}

/**
 * Holiday map: date string (YYYY-MM-DD) -> holiday info
 * This format ensures reliable date matching across all months and years
 */
export const holidayMap: Record<string, HolidayInfo> = {
  // 2024 Holidays
  "2024-01-01": { name: "New Year's Day", icon: "🎉" },
  "2024-01-26": { name: "Republic Day", icon: "🇮🇳" },
  "2024-02-14": { name: "Valentine's Day", icon: "❤️" },
  "2024-03-08": { name: "Holi", icon: "🎨" },
  "2024-03-25": { name: "Good Friday", icon: "✝️" },
  "2024-07-04": { name: "Independence Day", icon: "🎆" },
  "2024-08-15": { name: "Independence Day (India)", icon: "🇮🇳" },
  "2024-10-02": { name: "Gandhi Jayanti", icon: "🕊️" },
  "2024-10-31": { name: "Halloween", icon: "🎃" },
  "2024-11-01": { name: "Diwali", icon: "🪔" },
  "2024-11-28": { name: "Thanksgiving", icon: "🦃" },
  "2024-12-25": { name: "Christmas", icon: "🎄" },
  "2024-12-31": { name: "New Year's Eve", icon: "🥳" },

  // 2025 Holidays
  "2025-01-01": { name: "New Year's Day", icon: "🎉" },
  "2025-01-26": { name: "Republic Day", icon: "🇮🇳" },
  "2025-02-14": { name: "Valentine's Day", icon: "❤️" },
  "2025-03-14": { name: "Holi", icon: "🎨" },
  "2025-04-18": { name: "Good Friday", icon: "✝️" },
  "2025-07-04": { name: "Independence Day", icon: "🎆" },
  "2025-08-15": { name: "Independence Day (India)", icon: "🇮🇳" },
  "2025-10-02": { name: "Gandhi Jayanti", icon: "🕊️" },
  "2025-10-20": { name: "Diwali", icon: "🪔" },
  "2025-10-31": { name: "Halloween", icon: "🎃" },
  "2025-11-27": { name: "Thanksgiving", icon: "🦃" },
  "2025-12-25": { name: "Christmas", icon: "🎄" },
  "2025-12-31": { name: "New Year's Eve", icon: "🥳" },

  // 2026 Holidays
  "2026-01-01": { name: "New Year's Day", icon: "🎉" },
  "2026-01-26": { name: "Republic Day", icon: "🇮🇳" },
  "2026-02-14": { name: "Valentine's Day", icon: "❤️" },
  "2026-03-05": { name: "Holi", icon: "🎨" },
  "2026-04-03": { name: "Good Friday", icon: "✝️" },
  "2026-07-04": { name: "Independence Day", icon: "🎆" },
  "2026-08-15": { name: "Independence Day (India)", icon: "🇮🇳" },
  "2026-10-02": { name: "Gandhi Jayanti", icon: "🕊️" },
  "2026-10-31": { name: "Halloween", icon: "🎃" },
  "2026-11-08": { name: "Diwali", icon: "🪔" },
  "2026-11-26": { name: "Thanksgiving", icon: "🦃" },
  "2026-12-25": { name: "Christmas", icon: "🎄" },
  "2026-12-31": { name: "New Year's Eve", icon: "🥳" },

  // 2027 Holidays
  "2027-01-01": { name: "New Year's Day", icon: "🎉" },
  "2027-01-26": { name: "Republic Day", icon: "🇮🇳" },
  "2027-02-14": { name: "Valentine's Day", icon: "❤️" },
  "2027-03-22": { name: "Holi", icon: "🎨" },
  "2027-03-26": { name: "Good Friday", icon: "✝️" },
  "2027-07-04": { name: "Independence Day", icon: "🎆" },
  "2027-08-15": { name: "Independence Day (India)", icon: "🇮🇳" },
  "2027-10-02": { name: "Gandhi Jayanti", icon: "🕊️" },
  "2027-10-27": { name: "Diwali", icon: "🪔" },
  "2027-10-31": { name: "Halloween", icon: "🎃" },
  "2027-11-25": { name: "Thanksgiving", icon: "🦃" },
  "2027-12-25": { name: "Christmas", icon: "🎄" },
  "2027-12-31": { name: "New Year's Eve", icon: "🥳" },
};

/**
 * Get holiday info for a specific date
 * Uses string-based date comparison for 100% accuracy
 * 
 * @param date - The date to check
 * @returns Holiday info if date is a holiday, undefined otherwise
 */
export function getHolidayForDate(date: Date): HolidayInfo | undefined {
  // Format date as YYYY-MM-DD for reliable comparison
  const dateKey = format(date, "yyyy-MM-dd");
  return holidayMap[dateKey];
}

/**
 * Check if a date is a holiday
 * 
 * @param date - The date to check
 * @returns true if the date is a holiday
 */
export function isHoliday(date: Date): boolean {
  const dateKey = format(date, "yyyy-MM-dd");
  return dateKey in holidayMap;
}
