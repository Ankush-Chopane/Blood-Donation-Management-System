# Blood Donation Management System

A full-stack blood donation platform built with a Node.js/Express backend and a React + Vite frontend. The system supports donor registration, blood requests, inventory tracking, and appointment management.

## Features
- Donor and recipient management
- Blood request handling
- Inventory and stock tracking
- Appointment scheduling
- Authentication and email verification
- Responsive modern frontend

## Tech Stack
- Backend: Node.js, Express, MongoDB, JWT
- Frontend: React, Vite, Tailwind CSS

## Project Structure
- backend/: API server and business logic
- frontend/: React application
- _legacy/: older static assets and prototype files

## Getting Started

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Notes
- Configure environment variables before running the backend.
- A sample environment file is available in backend/.env.example.

## UI/UX design decisions

The **Every Drop Counts** frontend is designed mobile-first (`390×844`, centered up to `430px` on desktop) around a calm, high-contrast palette:
- **Primary (Teal):** `#0F8B8D`
- **Text / Dark (Charcoal):** `#16222A`
- **SOS & Urgent Only (Coral):** `#F4663B`
- **Highlights (Amber):** `#F5B041`
- **Background:** `#F6F8F8` with `#FFFFFF` cards (`8–12px` radius, `8px` spacing grid, `16px` base body text, minimum `48×48px` touch targets)

### Navigation Architecture
- **Global Bottom Tab Bar** (persistent on main screens): `Home | Find | SOS | Donate | Profile` with a raised coral center `SOS` button.
- **Drawer Menu** (hamburger on Home): Account, Help centre, Verification & about, Settings, Staff / Bank Dashboard, Log out.
- **Local Tabs** (inside Results): `Blood banks | Donors | Map` with **list-first** layout (`Option A`) and a clearly highlighted active tab.
- **Breadcrumbs:** Shown from level 3 down (e.g., `Find blood > Results > Bank details`).
- **Linear SOS Flow:** 3-step stepper with dot indicators (`1-2-3`) and explicit confirmation screen.
- **Consistent Icons:** Single rounded 2px-stroke line-icon set via `Icon.jsx` (`react-icons/fi` Feather icons).

### Sitemap → Screen Mapping (17 Core Screens + Legacy Dashboard)

| Group | Screen | Route | Component |
| :--- | :--- | :--- | :--- |
| Entry | Welcome | `/` | `frontend/src/pages/Welcome.jsx` |
| Entry | Register (Phone + Demo OTP / Email toggle) | `/register` | `frontend/src/pages/Register.jsx` |
| Entry | Login (Phone + Demo OTP / Email toggle) | `/login` | `frontend/src/pages/Login.jsx` |
| Home | Dashboard | `/home` | `frontend/src/pages/Home.jsx` |
| Find blood | Search | `/find` | `frontend/src/pages/FindSearch.jsx` |
| Find blood | Results (`Blood banks \| Donors \| Map`) | `/find/results` | `frontend/src/pages/FindResults.jsx` |
| Find blood | Bank details | `/find/banks/:id` | `frontend/src/pages/BankDetails.jsx` |
| Emergency SOS | Raise SOS (3-step flow) | `/sos` | `frontend/src/pages/RaiseSOS.jsx` |
| Emergency SOS | Live responses | `/sos/responses` | `frontend/src/pages/LiveResponses.jsx` |
| Donate | Become a donor | `/donate` | `frontend/src/pages/BecomeDonor.jsx` |
| Donate | Camps & drives | `/donate/camps` | `frontend/src/pages/Camps.jsx` |
| Donate | Donation history | `/donate/history` | `frontend/src/pages/DonationHistory.jsx` |
| Profile | Profile hub | `/profile` | `frontend/src/pages/Profile.jsx` |
| Profile | My details | `/profile/details` | `frontend/src/pages/MyDetails.jsx` |
| Profile | My requests (`Open`, `Matched`, `Closed`) | `/profile/requests` | `frontend/src/pages/MyRequests.jsx` |
| Profile | Notifications | `/profile/notifications` | `frontend/src/pages/Notifications.jsx` |
| Help & info | Help centre | `/help` | `frontend/src/pages/HelpCentre.jsx` |
| Help & info | Verification & about | `/verification` | `frontend/src/pages/Verification.jsx` |
| Legacy | Role-based Staff / Bank Dashboard | `/dashboard` | `frontend/src/pages/Dashboard.jsx` |

### Reusable Components (`frontend/src/components/ui/`)
`AppShell`, `Button`, `Chip`, `Card`, `Field`, `TabBar`, `TopBar`, `Drawer`, `StatusChip`, `StockBar`, `Stepper` (`UnitsStepper` & `StepDots`), `StateViews` (`DemoBadge`, `VerifiedBadge`, `LoadingList`, `EmptyState`, `ErrorState`), and `Icon`.

### Data & Safety
- Existing backend APIs (`/api/auth`, `/api/banks`, `/api/donors/me/availability`, `/api/donations`) remain untouched.
- Where the backend lacks a public endpoint (demo OTP, live SOS broadcast responses, camps & drives, fallback bank stock), mock data lives in `frontend/src/mocks/appData.js` and is visibly marked with a **Demo data** badge so it is never presented as real-time hospital stock.
