"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Note } from "@/types/calendar";
import { formatShortDate } from "@/lib/dateUtils";
import Button from "@/components/ui/Button";

interface NotesListProps {
  notes: Note[];
  onDelete: (id: string) => void;
  onEdit: (note: Note) => void;
}

export default function NotesList({ notes, onDelete, onEdit }: NotesListProps) {
  if (notes.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center dark:border-gray-700 dark:bg-gray-800">
        <p className="text-gray-500 dark:text-gray-400">
          No notes yet. Select a date range and add your first note!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {notes.map((note, index) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="rounded-lg border-l-4 bg-white p-4 shadow-md transition-all hover:shadow-lg dark:bg-gray-800"
            style={{ borderLeftColor: note.color }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <p className="whitespace-pre-wrap text-sm text-gray-900 dark:text-gray-100">
                  {note.content}
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                  {note.dateRange.start && (
                    <span className="rounded-full bg-gray-100 px-2 py-1 dark:bg-gray-700">
                      {note.dateRange.end && note.dateRange.start.getTime() !== note.dateRange.end.getTime()
                        ? `${formatShortDate(note.dateRange.start)} - ${formatShortDate(note.dateRange.end)}`
                        : formatShortDate(note.dateRange.start)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(note)}
                  className="h-8 w-8 p-0"
                  aria-label="Edit note"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </Button>
                <Button
                  variant="ghost"
                  size="xl"
                  onClick={() => onDelete(note.id)}
                  className="h-8 w-8 p-0 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                  aria-label="Delete note"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
