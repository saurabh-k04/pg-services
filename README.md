# Aryan Twin Towers PG Services - Website

  A modern, fully responsive PG accommodation website built with React + Vite + Tailwind CSS.

  ## Quick Start

  ```bash
  # 1. Install dependencies
  npm install

  # 2. Run development server
  npm run dev
  ```

  Open **http://localhost:5173** in your browser.

  ## Build for Production
  ```bash
  npm run build
  ```

  ## Pages
  | Route | Page |
  |-------|------|
  | `/` | Home page with hero, listings, amenities, testimonials |
  | `/listings` | PG listings with filters & sorting |
  | `/pg/:id` | PG detail with image carousel & WhatsApp |
  | `/about` | About the business |
  | `/contact` | Contact form with validation |
  | `/login` | Login page (UI only) |
  | `/signup` | Signup page (UI only) |

  ## Key Files
  - `src/data/mock-data.ts` — All PG listings & business details (edit here to customize)
  - `src/lib/whatsapp.ts` — WhatsApp link generator
  - `src/components/` — Reusable components (Navbar, Footer, PgCard, etc.)
  - `src/pages/` — All page components

  ## WhatsApp Number
  To change the WhatsApp number, edit `src/data/mock-data.ts`:
  ```ts
  export const BUSINESS = {
    whatsapp: "918947006259",  // Change this (country code + number, no +)
    ...
  };
  ```

  ## Backend Integration (Future)
  Replace mock data in `src/data/mock-data.ts` with API calls from your Spring Boot backend.
  