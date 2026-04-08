export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  content: string;
  dateRange: DateRange;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CalendarState {
  currentMonth: Date;
  selectedRange: DateRange;
  notes: Note[];
  theme: Theme;
  isDarkMode: boolean;
}

export interface Theme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
}

export interface MonthData {
  year: number;
  month: number;
  weeks: Date[][];
}

export interface Holiday {
  date: Date;
  name: string;
  icon?: string;
}
