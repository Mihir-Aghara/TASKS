# Project 1 — Expense Tracker

A responsive Expense Tracker built with React and Vite, demonstrating core React hooks and performance optimization patterns.

## Implemented Requirements

- **Responsive UI**: Adaptive grid and mobile-friendly transaction cards across desktop, tablet, and mobile viewports.
- **`useState`**: Manages expense records, form fields, validation errors, search/category filters, sorting, and edit state.
- **`useEffect`**: Fetches initial expense records from the mock JSON API (`/mock-expenses.json`) with `AbortController` cleanup, persists updates to `localStorage`, and binds keyboard shortcuts (`/` to search).
- **`useRef`**: Manages focus on the expense title input (`titleInputRef`), amount input (`amountInputRef`), and search input (`searchInputRef`) across mount, form submission, validation errors, editing, and quick-add actions.
- **`useMemo` & `useCallback`**: Memoizes filtered/sorted expense lists, KPI totals, and category breakdowns (`useMemo`), paired with stable callbacks (`useCallback`) and `React.memo` child components.

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
