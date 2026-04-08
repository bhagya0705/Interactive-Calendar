"use client";

import React, { useState } from "react";
import { useCalendarStore } from "@/store/calendarStore";
import Button from "@/components/ui/Button";
import { Note } from "@/types/calendar";

interface NoteEditorProps {
  onSave: (note: Note) => void;
  onCancel: () => void;
  initialNote?: Note;
}

const NOTE_COLORS = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#8b5cf6" },
  { name: "Pink", value: "#ec4899" },
  { name: "Green", value: "#10b981" },
  { name: "Yellow", value: "#f59e0b" },
  { name: "Red", value: "#ef4444" },
];

export default function NoteEditor({ onSave, onCancel, initialNote }: NoteEditorProps) {
  const { selectedRange } = useCalendarStore();
  const [content, setContent] = useState(initialNote?.content || "");
  const [color, setColor] = useState(initialNote?.color || NOTE_COLORS[0].value);

  const handleSave = () => {
    if (!content.trim()) return;

    const note: Note = {
      id: initialNote?.id || `note-${Date.now()}`,
      content: content.trim(),
      dateRange: selectedRange,
      color,
      createdAt: initialNote?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    onSave(note);
    setContent("");
  };

  return (
    <div className="rounded-lg border-2 border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Add a note..."
        className="w-full resize-none rounded-md border border-gray-300 bg-white p-3 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder-gray-500"
        rows={4}
      />

      {/* Color Picker */}
      <div className="mt-3 flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Color:</span>
        <div className="flex gap-2">
          {NOTE_COLORS.map((noteColor) => (
            <button
              key={noteColor.value}
              onClick={() => setColor(noteColor.value)}
              className={`h-6 w-6 rounded-full transition-all hover:scale-110 ${color === noteColor.value ? "ring-2 ring-gray-900 ring-offset-2 dark:ring-gray-100" : ""
                }`}
              style={{ backgroundColor: noteColor.value }}
              title={noteColor.name}
              type="button"
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" size="sm" onClick={handleSave} disabled={!content.trim()}>
          {initialNote ? "Update" : "Add Note"}
        </Button>
      </div>
    </div>
  );
}
