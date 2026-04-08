"use client";

import React from "react";

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

/**
 * Application header with branding and theme toggle.
 */
export default function Header({ isDark, onToggleTheme }: HeaderProps) {
  return (
    <header className="w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm"
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-text-primary">
            Wall Calendar
          </h1>
          <p className="text-xs text-text-muted -mt-0.5">
            Interactive &amp; Beautiful
          </p>
        </div>
      </div>

      {/* Theme Toggle */}
      <button
        id="theme-toggle"
        onClick={onToggleTheme}
        className="relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-background"
        style={{
          background: isDark
            ? "linear-gradient(135deg, #1e1b4b, #312e81)"
            : "linear-gradient(135deg, #fef3c7, #fde68a)",
        }}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        <span
          className="absolute top-0.5 rounded-full w-6 h-6 flex items-center justify-center transition-all duration-300 shadow-md"
          style={{
            left: isDark ? "calc(100% - 26px)" : "2px",
            background: isDark ? "#312e81" : "#ffffff",
          }}
        >
          {isDark ? (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#a5b4fc"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          )}
        </span>
      </button>
    </header>
  );
}
