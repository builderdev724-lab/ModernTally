# Project Overview

Short summary: This is a Vite + React UI project implementing a Model Tally (accounting) interface. It provides a theme system, auth/company contexts, a sidebar navigation and multiple modules (Dashboard, Voucher Entry, Ledger, Inventory, Stock, Reports, GST, Banking, Payroll, Settings, etc.). UI building blocks live under `src/components/ui`.

## How to run
- **Install:** use your preferred package manager (project uses Vite + React).
- **Dev:** `npm run dev` (script runs `vite`).
- **Build:** `npm run build` (script runs `vite build`).

## Key dependencies
- React, React DOM
- Vite (dev/build)
- Radix UI primitives
- lucide-react, recharts, react-hook-form, sonner, etc.

## Files and folders (what's done in each)

- **index.html**: Root HTML template used by Vite.
- **package.json**: Project metadata, dependencies and `dev`/`build` scripts.
- **README.md**: Repository-level README (project notes and instructions).
- **vite.config.ts**: Vite configuration for bundling and dev server.

- **src/main.tsx**: App entry. Renders the root React app and imports global CSS.
- **src/App.tsx**: Root React component. Wraps the app with `ThemeProvider`, `AuthProvider`, and `CompanyProvider`. Renders `Sidebar` and switches between module pages (Dashboard, VoucherEntry, LedgerManagement, InventoryManagement, StockManagement, Reports, GSTManagement, Banking, Payroll, Settings). Handles login/signup views when unauthenticated.
- **src/index.css**: Global CSS (Tailwind or custom utilities).
- **src/Attributions.md**: Attributions used in the project.

- **src/components/**: Main UI components and pages. Each file's high-level purpose:
  - `AuthContext.tsx`: Authentication provider and `useAuth` hook (manages `user`, login/logout flows and related state).
  - `CompanyContext.tsx`: Manages selected company and company-related state across the app.
  - `ThemeProvider.tsx`: Theme (light/dark) provider and context for the app.
  - `Sidebar.tsx`: Left navigation component letting user switch modules.
  - `Dashboard.tsx`: Main dashboard page and summary widgets.
  - `VoucherEntry.tsx`: UI for creating/editing vouchers (accounting entries).
  - `LedgerManagement.tsx`: Ledger listing and management views.
  - `InventoryManagement.tsx`: Inventory-related UI.
  - `StockManagement.tsx`: Stock-specific management screens.
  - `Reports.tsx`: Reporting pages and visualizations.
  - `GSTManagement.tsx`: GST (tax) related management features.
  - `Banking.tsx`: Banking module UI.
  - `Payroll.tsx`: Payroll management UI.
  - `Settings.tsx`: Application settings screens.
  - `Login.tsx`: Login form and flow (switches to signup if needed).
  - `SignUp.tsx`: Sign-up form and flow (switches to login if needed).

- **src/components/ui/**
  - `image-with-fallback.tsx`: Image component that renders a fallback if image fails to load (generic utility image component).

- **src/components/ui/**: Small, reusable UI primitives and patterns. This folder contains many components (accordion, alert, button, card, dialog, form, input, table, toast/sonner wrapper, etc.) that are used across pages. Examples:
  - `button.tsx`, `input.tsx`, `form.tsx`: Form and control primitives.
  - `dialog.tsx`, `popover.tsx`, `dropdown-menu.tsx`, `alert-dialog.tsx`: Overlay components.
  - `table.tsx`, `card.tsx`, `chart.tsx`: Data display components.
  - `use-mobile.ts`, `utils.ts`: Small hooks/utilities used by UI primitives.

- **src/guidelines/**
  - `Guidelines.md`: Design and implementation guidelines for the UI components and patterns.

- **src/styles/**
  - `globals.css`: Global CSS variables and base styles.

## Notes & next steps
- The overview here is based on filenames and primary entry files. If you want a deeper per-file breakdown (e.g., props, exported functions, or key logic inside each file), tell me which files to expand and I'll produce detailed sections for them.

---
Generated on 2026-01-07.
