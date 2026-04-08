"use client";

import React, { useState, useMemo, useCallback } from "react";
import { formatShortDate, formatDateDisplay } from "@/utils/dateUtils";

export interface Note {
  id: string;
  text: string;
  dateRange: string; // "YYYY-MM-DD" or "YYYY-MM-DD to YYYY-MM-DD"
  dateKeys: string[]; // All date keys this note applies to
  createdAt: string;
  updatedAt: string;
}

interface NotesPanelProps {
  notes: Note[];
  selectedDateKeys: string[];
  startDate: Date | null;
  endDate: Date | null;
  onAddNote: (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => void;
  onUpdateNote: (id: string, text: string) => void;
  onDeleteNote: (id: string) => void;
}

/**
 * Notes panel component for managing date-linked notes.
 * Supports adding, editing, and deleting notes tied
 * to the currently selected date range.
 */
export default function NotesPanel({
  notes,
  selectedDateKeys,
  startDate,
  endDate,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: NotesPanelProps) {
  const [newNote, setNewNote] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  // Filter notes relevant to the selected dates
  const relevantNotes = useMemo(() => {
    if (selectedDateKeys.length === 0) return notes;
    return notes.filter((note) =>
      note.dateKeys.some((key) => selectedDateKeys.includes(key))
    );
  }, [notes, selectedDateKeys]);

  const handleAdd = useCallback(() => {
    if (!newNote.trim() || selectedDateKeys.length === 0) return;

    const dateRange =
      startDate && endDate
        ? `${formatShortDate(startDate)} → ${formatShortDate(endDate)}`
        : startDate
          ? formatShortDate(startDate)
          : "";

    onAddNote({
      text: newNote.trim(),
      dateRange,
      dateKeys: [...selectedDateKeys],
    });
    setNewNote("");
  }, [newNote, selectedDateKeys, startDate, endDate, onAddNote]);

  const handleStartEdit = useCallback((note: Note) => {
    setEditingId(note.id);
    setEditText(note.text);
  }, []);

  const handleSaveEdit = useCallback(() => {
    if (editingId && editText.trim()) {
      onUpdateNote(editingId, editText.trim());
      setEditingId(null);
      setEditText("");
    }
  }, [editingId, editText, onUpdateNote]);

  const handleCancelEdit = useCallback(() => {
    setEditingId(null);
    setEditText("");
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleAdd();
      }
    },
    [handleAdd]
  );

  const handleEditKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSaveEdit();
      }
      if (e.key === "Escape") {
        handleCancelEdit();
      }
    },
    [handleSaveEdit, handleCancelEdit]
  );

  const hasSelection = selectedDateKeys.length > 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Section Header */}
      <div className="flex items-center gap-2">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-accent-primary"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
        <h3 className="text-base font-bold text-text-primary">Notes</h3>
        <span className="ml-auto text-xs text-text-muted bg-hover-bg px-2 py-0.5 rounded-full">
          {relevantNotes.length}
        </span>
      </div>

      {/* Add Note Input */}
      <div
        className={`rounded-xl border-2 border-dashed transition-all duration-200 ${
          hasSelection
            ? "border-accent-primary/30 bg-accent-primary/5"
            : "border-border bg-hover-bg/30 opacity-60"
        }`}
      >
        <div className="p-3 flex flex-col gap-2">
          {!hasSelection && (
            <p className="text-xs text-text-muted text-center py-1">
              Select a date range to add notes
            </p>
          )}
          {hasSelection && (
            <>
              <textarea
                id="note-input"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Write a note for the selected dates..."
                className="w-full bg-transparent text-sm text-text-primary placeholder-text-muted resize-none focus:outline-none min-h-[60px]"
                rows={2}
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-muted">
                  {startDate && (
                    <>
                      📅{" "}
                      {endDate
                        ? `${formatShortDate(startDate)} → ${formatShortDate(endDate)}`
                        : formatShortDate(startDate)}
                    </>
                  )}
                </span>
                <button
                  id="add-note"
                  onClick={handleAdd}
                  disabled={!newNote.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-accent-primary hover:bg-accent-secondary transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
                >
                  Add Note
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Notes List */}
      <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1">
        {relevantNotes.length === 0 && (
          <div className="text-center py-8 text-text-muted">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="mx-auto mb-2 opacity-40"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p className="text-sm">
              {hasSelection
                ? "No notes for selected dates"
                : "Select dates to see related notes"}
            </p>
          </div>
        )}

        {relevantNotes.map((note) => (
          <div
            key={note.id}
            className="group rounded-xl bg-note-bg border border-note-border p-3 animate-scale-in transition-all duration-200 hover:shadow-sm"
          >
            {editingId === note.id ? (
              /* Edit Mode */
              <div className="flex flex-col gap-2">
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={handleEditKeyDown}
                  className="w-full bg-transparent text-sm text-text-primary resize-none focus:outline-none min-h-[50px]"
                  rows={2}
                  autoFocus
                />
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={handleCancelEdit}
                    className="px-2.5 py-1 rounded-md text-xs text-text-muted hover:text-text-primary transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold text-white bg-success hover:bg-success/80 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              /* Display Mode */
              <>
                <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed">
                  {note.text}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-text-muted">
                    📅 {note.dateRange}
                  </span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                      onClick={() => handleStartEdit(note)}
                      className="p-1 rounded-md text-text-muted hover:text-accent-primary hover:bg-accent-primary/10 transition-all"
                      aria-label="Edit note"
                      title="Edit"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDeleteNote(note.id)}
                      className="p-1 rounded-md text-text-muted hover:text-danger hover:bg-danger/10 transition-all"
                      aria-label="Delete note"
                      title="Delete"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
