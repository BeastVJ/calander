"use client";

import React from "react";
import { formatMonthYear } from "@/utils/dateUtils";

interface HeroImageProps {
  currentMonth: Date;
}

/**
 * Hero image section for the wall calendar.
 * Displays a dynamic gradient landscape illustration
 * that changes tint based on the month, overlaid with
 * the current month/year text.
 */
export default function HeroImage({ currentMonth }: HeroImageProps) {
  const month = currentMonth.getMonth();
  const monthYear = formatMonthYear(currentMonth);

  // Seasonal color palettes that change with the month
  const seasonalColors: Record<number, { sky: string; ground: string; accent: string }> = {
    0: { sky: "#1e3a5f", ground: "#2d4a6f", accent: "#93c5fd" },   // Jan - Winter blue
    1: { sky: "#2d3a5f", ground: "#3d4a6f", accent: "#a5b4fc" },   // Feb - Late winter
    2: { sky: "#065f46", ground: "#047857", accent: "#6ee7b7" },   // Mar - Early spring
    3: { sky: "#15803d", ground: "#16a34a", accent: "#86efac" },   // Apr - Spring green
    4: { sky: "#166534", ground: "#22c55e", accent: "#bbf7d0" },   // May - Full spring
    5: { sky: "#854d0e", ground: "#ca8a04", accent: "#fde68a" },   // Jun - Early summer
    6: { sky: "#9a3412", ground: "#ea580c", accent: "#fed7aa" },   // Jul - Summer
    7: { sky: "#92400e", ground: "#d97706", accent: "#fde68a" },   // Aug - Late summer
    8: { sky: "#78350f", ground: "#b45309", accent: "#fcd34d" },   // Sep - Early autumn
    9: { sky: "#7c2d12", ground: "#c2410c", accent: "#fdba74" },   // Oct - Autumn
    10: { sky: "#44403c", ground: "#78716c", accent: "#d6d3d1" },  // Nov - Late autumn
    11: { sky: "#1e293b", ground: "#334155", accent: "#94a3b8" },  // Dec - Winter
  };

  const colors = seasonalColors[month] || seasonalColors[0];

  return (
    <div className="relative w-full h-full min-h-[200px] md:min-h-[300px] rounded-2xl overflow-hidden shadow-lg">
      {/* SVG Landscape Illustration */}
      <svg
        viewBox="0 0 800 400"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          {/* Sky gradient */}
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.sky} />
            <stop offset="60%" stopColor={colors.sky} stopOpacity="0.7" />
            <stop offset="100%" stopColor={colors.accent} stopOpacity="0.3" />
          </linearGradient>
          {/* Mountain gradient */}
          <linearGradient id="mtnGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.ground} stopOpacity="0.8" />
            <stop offset="100%" stopColor={colors.ground} />
          </linearGradient>
          {/* Sun/Moon glow */}
          <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={colors.accent} stopOpacity="0.9" />
            <stop offset="50%" stopColor={colors.accent} stopOpacity="0.3" />
            <stop offset="100%" stopColor={colors.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky */}
        <rect width="800" height="400" fill="url(#skyGrad)" />

        {/* Stars (for winter months) */}
        {(month === 11 || month === 0 || month === 1) && (
          <g opacity="0.6">
            <circle cx="100" cy="50" r="1.5" fill="white" />
            <circle cx="200" cy="80" r="1" fill="white" />
            <circle cx="350" cy="40" r="1.5" fill="white" />
            <circle cx="500" cy="70" r="1" fill="white" />
            <circle cx="650" cy="30" r="1.5" fill="white" />
            <circle cx="720" cy="90" r="1" fill="white" />
            <circle cx="150" cy="120" r="0.8" fill="white" />
            <circle cx="450" cy="100" r="1.2" fill="white" />
            <circle cx="600" cy="60" r="0.8" fill="white" />
          </g>
        )}

        {/* Sun/Moon */}
        <circle cx="650" cy="100" r="60" fill="url(#sunGlow)" />
        <circle cx="650" cy="100" r="25" fill={colors.accent} opacity="0.8" />

        {/* Far mountains */}
        <path
          d="M0,280 Q100,180 200,250 Q300,150 400,220 Q500,140 600,200 Q700,160 800,230 L800,400 L0,400 Z"
          fill={colors.ground}
          opacity="0.3"
        />

        {/* Mid mountains */}
        <path
          d="M0,300 Q80,220 160,280 Q240,200 350,260 Q450,190 550,250 Q650,210 750,270 Q780,260 800,280 L800,400 L0,400 Z"
          fill={colors.ground}
          opacity="0.5"
        />

        {/* Near hills */}
        <path
          d="M0,330 Q100,280 200,320 Q300,270 400,310 Q500,280 600,320 Q700,290 800,330 L800,400 L0,400 Z"
          fill={colors.ground}
          opacity="0.7"
        />

        {/* Ground */}
        <path
          d="M0,360 Q200,340 400,355 Q600,345 800,360 L800,400 L0,400 Z"
          fill={colors.ground}
          opacity="0.9"
        />

        {/* Trees (for spring/summer months) */}
        {month >= 2 && month <= 9 && (
          <g opacity="0.6">
            <ellipse cx="120" cy="340" rx="15" ry="25" fill="#166534" />
            <ellipse cx="280" cy="335" rx="12" ry="20" fill="#15803d" />
            <ellipse cx="500" cy="340" rx="18" ry="28" fill="#166534" />
            <ellipse cx="680" cy="338" rx="14" ry="22" fill="#15803d" />
          </g>
        )}

        {/* Snow on ground (winter) */}
        {(month === 11 || month === 0 || month === 1) && (
          <g opacity="0.4">
            <ellipse cx="200" cy="370" rx="100" ry="8" fill="white" />
            <ellipse cx="550" cy="375" rx="80" ry="6" fill="white" />
          </g>
        )}

        {/* Clouds */}
        <g opacity="0.2">
          <ellipse cx="180" cy="80" rx="60" ry="20" fill="white" />
          <ellipse cx="220" cy="75" rx="40" ry="16" fill="white" />
          <ellipse cx="550" cy="50" rx="50" ry="18" fill="white" />
          <ellipse cx="580" cy="45" rx="35" ry="14" fill="white" />
        </g>
      </svg>

      {/* Gradient overlay for text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* Month/Year overlay text */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight drop-shadow-lg">
          {monthYear}
        </h2>
        <p className="text-sm md:text-base text-white/70 mt-1 font-medium drop-shadow">
          Your Wall Calendar
        </p>
      </div>

      {/* Subtle border inset for paper effect */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 pointer-events-none" />
    </div>
  );
}
