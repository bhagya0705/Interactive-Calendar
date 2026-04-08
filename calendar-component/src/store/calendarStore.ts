import { create } from "zustand";
import { DateRange, Note, Theme } from "@/types/calendar";

interface CalendarStore {
  currentMonth: Date;
  selectedRange: DateRange;
  savedRanges: DateRange[]; // Historical ranges
  hoveredDate: Date | null;
  notes: Note[];
  theme: Theme;
  isDarkMode: boolean;

  setCurrentMonth: (date: Date) => void;
  setSelectedRange: (range: DateRange) => void;
  addSavedRange: (range: DateRange) => void;
  clearSavedRanges: () => void;
  setHoveredDate: (date: Date | null) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  setTheme: (theme: Theme) => void;
  toggleDarkMode: () => void;
  clearSelection: () => void;
}

export const useCalendarStore = create<CalendarStore>((set) => ({
  currentMonth: new Date(),
  selectedRange: { start: null, end: null },
  savedRanges: [],
  hoveredDate: null,
  notes: [],
  theme: {
    primary: "#3b82f6",
    secondary: "#8b5cf6",
    accent: "#ec4899",
    background: "#ffffff",
    foreground: "#1f2937",
  },
  isDarkMode: false,

  setCurrentMonth: (date) => set({ currentMonth: date }),

  setSelectedRange: (range) => set({ selectedRange: range }),

  addSavedRange: (range) =>
    set((state) => ({
      savedRanges: [...state.savedRanges, range],
    })),

  clearSavedRanges: () => set({ savedRanges: [] }),

  setHoveredDate: (date) => set({ hoveredDate: date }),

  addNote: (note) => set((state) => ({ notes: [...state.notes, note] })),

  updateNote: (id, updatedNote) =>
    set((state) => ({
      notes: state.notes.map((note) =>
        note.id === id ? { ...note, ...updatedNote, updatedAt: new Date() } : note
      ),
    })),

  deleteNote: (id) => set((state) => ({ notes: state.notes.filter((note) => note.id !== id) })),

  setTheme: (theme) => set({ theme }),

  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

  clearSelection: () => set({ selectedRange: { start: null, end: null }, hoveredDate: null }),
}));
