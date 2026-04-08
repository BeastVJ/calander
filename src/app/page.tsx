"use client";

import React, { useCallback, useMemo, useEffect, useState } from "react";
import Header from "@/components/Header";
import HeroImage from "@/components/HeroImage";
import CalendarGrid from "@/components/CalendarGrid";
import NotesPanel, { Note } from "@/components/NotesPanel";
import { useCalendar } from "@/hooks/useCalendar";
import { useLocalStorage } from "@/hooks/useLocalStorage";

/**
 * Main Interactive Wall Calendar page.
 * Orchestrates all sub-components and manages global state
 * including theme toggling and notes persistence.
 */
export default function Home() {
  const [mounted, setMounted] = useState(false);

  // Theme state
  const [isDark, setIsDark] = useLocalStorage<boolean>("calendar-dark-mode", false);

  // Calendar logic
  const calendar = useCalendar();

  // Notes persistence
  const [notes, setNotes] = useLocalStorage<Note[]>("calendar-notes", []);

  // Track which date keys have notes for quick lookup in the grid
  const noteDateKeys = useMemo(() => {
    const keys = new Set<string>();
    notes.forEach((note) => {
      note.dateKeys.forEach((k) => keys.add(k));
    });
    return keys;
  }, [notes]);

  // Apply theme to document
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute(
        "data-theme",
        isDark ? "dark" : "light"
      );
    }
  }, [isDark, mounted]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev: boolean) => !prev);
  }, [setIsDark]);

  // Note CRUD handlers
  const handleAddNote = useCallback(
    (noteData: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const newNote: Note = {
        ...noteData,
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: now,
        updatedAt: now,
      };
      setNotes((prev: Note[]) => [newNote, ...prev]);
    },
    [setNotes]
  );

  const handleUpdateNote = useCallback(
    (id: string, text: string) => {
      setNotes((prev: Note[]) =>
        prev.map((n) =>
          n.id === id
            ? { ...n, text, updatedAt: new Date().toISOString() }
            : n
        )
      );
    },
    [setNotes]
  );

  const handleDeleteNote = useCallback(
    (id: string) => {
      setNotes((prev: Note[]) => prev.filter((n) => n.id !== id));
    },
    [setNotes]
  );

  // Keyboard navigation for month switching
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        calendar.goToPrevMonth();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        calendar.goToNextMonth();
      } else if (e.key === "Escape") {
        calendar.clearSelection();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [calendar]);

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-accent-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col paper-texture">
      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 pb-8">
        <div className="mx-auto max-w-7xl">
          {/* Desktop: Two-column / Mobile: Stacked */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Left Column: Hero Image */}
            <div className="lg:col-span-5">
              <div className="sticky top-6">
                <HeroImage currentMonth={calendar.currentMonth} />

                {/* Keyboard shortcuts hint (desktop only) */}
                <div className="hidden lg:flex items-center gap-4 mt-4 text-xs text-text-muted justify-center">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-hover-bg border border-border text-[10px] font-mono">
                      ←
                    </kbd>
                    <kbd className="px-1.5 py-0.5 rounded bg-hover-bg border border-border text-[10px] font-mono">
                      →
                    </kbd>
                    Navigate months
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-hover-bg border border-border text-[10px] font-mono">
                      Esc
                    </kbd>
                    Clear selection
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Calendar + Notes */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Calendar Card */}
              <div
                className="rounded-2xl p-5 sm:p-6 transition-shadow duration-300"
                style={{
                  background: "var(--card-bg)",
                  boxShadow: "var(--card-shadow)",
                }}
              >
                <CalendarGrid
                  currentMonth={calendar.currentMonth}
                  calendarDays={calendar.calendarDays}
                  startDate={calendar.startDate}
                  endDate={calendar.endDate}
                  direction={calendar.direction}
                  noteDateKeys={noteDateKeys}
                  onSelectDate={calendar.selectDate}
                  onNextMonth={calendar.goToNextMonth}
                  onPrevMonth={calendar.goToPrevMonth}
                  onGoToToday={calendar.goToToday}
                  onClearSelection={calendar.clearSelection}
                />
              </div>

              {/* Notes Card */}
              <div
                className="rounded-2xl p-5 sm:p-6 transition-shadow duration-300"
                style={{
                  background: "var(--card-bg)",
                  boxShadow: "var(--card-shadow)",
                }}
              >
                <NotesPanel
                  notes={notes}
                  selectedDateKeys={calendar.selectedDateKeys}
                  startDate={calendar.startDate}
                  endDate={calendar.endDate}
                  onAddNote={handleAddNote}
                  onUpdateNote={handleUpdateNote}
                  onDeleteNote={handleDeleteNote}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 sm:px-6 py-4 text-center text-xs text-text-muted border-t border-border">
        Interactive Wall Calendar &middot; Built with Next.js &amp; Tailwind CSS
      </footer>
    </div>
  );
}
