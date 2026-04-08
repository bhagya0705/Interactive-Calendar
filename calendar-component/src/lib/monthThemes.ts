export interface MonthTheme {
  month: number;
  name: string;
  gradient: string;
  primary: string;
  secondary: string;
  accent: string;
  textColor: string;
}

export const monthThemes: MonthTheme[] = [
  {
    month: 0,
    name: "January",
    gradient: "from-blue-100 via-indigo-100 to-purple-100 dark:from-blue-950 dark:via-indigo-950 dark:to-purple-950",
    primary: "#3b82f6",
    secondary: "#6366f1",
    accent: "#8b5cf6",
    textColor: "#1e3a8a",
  },
  {
    month: 1,
    name: "February",
    gradient: "from-pink-100 via-rose-100 to-red-100 dark:from-pink-950 dark:via-rose-950 dark:to-red-950",
    primary: "#ec4899",
    secondary: "#f43f5e",
    accent: "#ef4444",
    textColor: "#9f1239",
  },
  {
    month: 2,
    name: "March",
    gradient: "from-green-100 via-emerald-100 to-teal-100 dark:from-green-950 dark:via-emerald-950 dark:to-teal-950",
    primary: "#10b981",
    secondary: "#14b8a6",
    accent: "#059669",
    textColor: "#065f46",
  },
  {
    month: 3,
    name: "April",
    gradient: "from-yellow-100 via-amber-100 to-orange-100 dark:from-yellow-950 dark:via-amber-950 dark:to-orange-950",
    primary: "#f59e0b",
    secondary: "#f97316",
    accent: "#eab308",
    textColor: "#92400e",
  },
  {
    month: 4,
    name: "May",
    gradient: "from-lime-100 via-green-100 to-emerald-100 dark:from-lime-950 dark:via-green-950 dark:to-emerald-950",
    primary: "#84cc16",
    secondary: "#10b981",
    accent: "#22c55e",
    textColor: "#365314",
  },
  {
    month: 5,
    name: "June",
    gradient: "from-cyan-100 via-sky-100 to-blue-100 dark:from-cyan-950 dark:via-sky-950 dark:to-blue-950",
    primary: "#06b6d4",
    secondary: "#0ea5e9",
    accent: "#3b82f6",
    textColor: "#164e63",
  },
  {
    month: 6,
    name: "July",
    gradient: "from-orange-100 via-red-100 to-rose-100 dark:from-orange-950 dark:via-red-950 dark:to-rose-950",
    primary: "#f97316",
    secondary: "#ef4444",
    accent: "#f43f5e",
    textColor: "#9a3412",
  },
  {
    month: 7,
    name: "August",
    gradient: "from-amber-100 via-yellow-100 to-lime-100 dark:from-amber-950 dark:via-yellow-950 dark:to-lime-950",
    primary: "#f59e0b",
    secondary: "#eab308",
    accent: "#84cc16",
    textColor: "#78350f",
  },
  {
    month: 8,
    name: "September",
    gradient: "from-purple-100 via-violet-100 to-indigo-100 dark:from-purple-950 dark:via-violet-950 dark:to-indigo-950",
    primary: "#a855f7",
    secondary: "#8b5cf6",
    accent: "#6366f1",
    textColor: "#581c87",
  },
  {
    month: 9,
    name: "October",
    gradient: "from-orange-100 via-amber-100 to-yellow-100 dark:from-orange-950 dark:via-amber-950 dark:to-yellow-950",
    primary: "#f97316",
    secondary: "#f59e0b",
    accent: "#fb923c",
    textColor: "#9a3412",
  },
  {
    month: 10,
    name: "November",
    gradient: "from-stone-100 via-amber-100 to-orange-100 dark:from-stone-950 dark:via-amber-950 dark:to-orange-950",
    primary: "#78716c",
    secondary: "#f59e0b",
    accent: "#f97316",
    textColor: "#44403c",
  },
  {
    month: 11,
    name: "December",
    gradient: "from-blue-100 via-cyan-100 to-sky-100 dark:from-blue-950 dark:via-cyan-950 dark:to-sky-950",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#0ea5e9",
    textColor: "#1e3a8a",
  },
];

export function getMonthTheme(month: number): MonthTheme {
  return monthThemes[month] || monthThemes[0];
}
