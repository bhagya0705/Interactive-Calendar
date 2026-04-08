"use client";

import React, { useState } from "react";
import { useCalendarStore } from "@/store/calendarStore";
import NoteEditor from "./NoteEditor";
import NotesList from "./NotesList";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Note } from "@/types/calendar";

export default function NotesSection() {
  const { notes, selectedRange, addNote, updateNote, deleteNote } = useCalendarStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | undefined>(undefined);

  const handleSaveNote = (note: Note) => {
    if (editingNote) {
      updateNote(note.id, note);
    } else {
      addNote(note);
    }
    setIsEditing(false);
    setEditingNote(undefined);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingNote(undefined);
  };

  const canAddNote = selectedRange.start !== null;

  return (
    <Card shadow="lg" className="p-4 sm:p-6">
      <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100">Notes</h3>
        {!isEditing && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsEditing(true)}
            disabled={!canAddNote}
            title={!canAddNote ? "Select a date to add a note" : ""}
            className="w-full sm:w-auto"
          >
            <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Note
          </Button>
        )}
      </div>

      {isEditing ? (
        <NoteEditor
          onSave={handleSaveNote}
          onCancel={handleCancelEdit}
          initialNote={editingNote}
        />
      ) : (
        <NotesList notes={notes} onDelete={deleteNote} onEdit={handleEditNote} />
      )}
    </Card>
  );
}
