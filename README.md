# 🗓️ Interactive Wall Calendar

A visually polished, production-quality interactive wall calendar built with **Next.js**, **React**, **Tailwind CSS**, and **date-fns**. Inspired by physical wall calendars with a hero image, notes section, and smooth animations.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)

---

## ✨ Features

### 📅 Calendar Grid
- Full month view with correct day alignment
- Day names header (Sun–Sat)
- Today's date highlight with animated ring
- Previous/Next month navigation with smooth animations
- "Go to Today" quick button

### 🎯 Date Range Selection
- Click-to-select start and end dates
- Start date (indigo) and end date (purple) distinct colors
- Highlighted range between dates
- Smart edge case handling (same day, reverse order)
- Clear selection button
- Mini preview of selected range with day count

### 📝 Notes System
- Add notes for any selected date range
- Inline edit and delete notes
- Notes linked to specific dates
- Filtered view when dates are selected
- Persisted in **localStorage** – survives page refreshes
- Keyboard shortcut: Enter to add, Escape to cancel edit

### 🎨 Design & Theme
- **Wall calendar aesthetic** – paper texture, soft shadows, card layout
- **Seasonal hero image** – Dynamic SVG landscape that changes with each month
- **Light/Dark mode toggle** with smooth transitions
- **Responsive design**:
  - Desktop: Two-column (Hero | Calendar + Notes)
  - Mobile: Stacked (Hero → Calendar → Notes)

### 🎬 Animations
- Page flip animation on month change
- Scale-in effects on selections
- Today's date pulse ring
- Hover effects with scale transitions
- Smooth theme transitions

### 🏖️ Holiday Markers
- Built-in holiday data with red dot indicators
- Tooltip on hover showing holiday name
- Includes US & Indian holidays

### ⌨️ Keyboard Navigation
- `←` / `→` arrows: Navigate months
- `Esc`: Clear date selection

---

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Design system, tokens, animations
│   ├── layout.tsx           # Root layout with Inter font & SEO
│   └── page.tsx             # Main page orchestrator
├── components/
│   ├── Header.tsx           # Branding & theme toggle
│   ├── HeroImage.tsx        # Dynamic seasonal SVG landscape
│   ├── CalendarGrid.tsx     # Month grid with navigation
│   ├── DayCell.tsx          # Individual day with all states
│   ├── RangeSelector.tsx    # Range preview & clear button
│   └── NotesPanel.tsx       # Notes CRUD panel
├── hooks/
│   ├── useCalendar.ts       # Calendar state & logic
│   └── useLocalStorage.ts   # SSR-safe localStorage persistence
└── utils/
    └── dateUtils.ts         # Date operations & holiday data
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd calander

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** | App Router, SSR, routing |
| **React 19** | UI components with hooks |
| **Tailwind CSS 4** | Utility-first styling |
| **date-fns** | Date manipulation & formatting |
| **TypeScript** | Type safety |
| **localStorage** | Client-side persistence |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `< 1024px` (mobile/tablet) | Single-column stacked |
| `≥ 1024px` (desktop) | Two-column side-by-side |

---

## 🎯 Key Design Decisions

1. **No external images** – The hero section uses a dynamic SVG illustration that adapts seasonally, avoiding CDN dependencies
2. **SSR-safe hooks** – localStorage access is deferred to `useEffect` to prevent hydration mismatches
3. **CSS variables for theming** – Enables instant light/dark mode switching without re-renders
4. **Memoized computations** – Calendar days, range detection, and note filtering are all memoized for performance
5. **Accessible** – ARIA labels, keyboard navigation, focus rings, and semantic HTML throughout

---

## 📄 License

MIT
