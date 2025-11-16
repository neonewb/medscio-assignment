## Project Overview

Thank you for the assignment. Below is a summary of the main design and technical choices.

### UI/UX Design

Designed for medical professionals, optimized for speed and readability:

- **Autofocus on search** – Ready to type on page load
- **Debounced search (300ms)** – Cuts redundant requests while staying responsive
- **Smart fuzzy search** – Handles typos via Damerau–Levenshtein distance
- **Clear visual hierarchy** – Card layout, readable typography, good spacing
- **Date sorting** – Newest/oldest toggle
- **Loading states** – Skeleton loaders while fetching data
- **Responsive layout** – Works well on mobile, tablet, and desktop

### Architecture & Technical Decisions

#### Code Quality & Tooling
- **Biome** – Single tool for linting + formatting (faster ESLint/Prettier replacement)
- **Jest** – Unit tests for utilities (debounce, smart search, Result type, sorting)
- **Component tests** – Limited for now, but structure is test-friendly

#### Search Implementation
- **Custom fuzzy search** using `damerau-levenshtein`:
  - Exact matches (highest score)
  - Prefix matches
  - Substring matches
  - Fuzzy matches with configurable similarity (default **0.7**)
- **Score-based ranking** – Results ordered by relevance
- **Server-side filtering & sorting**
- **Data cache** – Query results cached for 24 hours

#### State Management & Data Fetching
- **Custom `useFetch` hook** – Typed, lightweight fetching
- **Result type pattern** – Explicit, typed error handling (railway-oriented, inspired by Rust)
- **URL-based state** – Search params persisted in the URL for sharing and navigation

#### Internationalization
- **next-intl** – English and Dutch support
- **Language switcher** – Quick toggle between locales
- **Localized dates** – Date formatting respects user locale

#### Error Handling
- **Typed errors** – All error branches modeled with the Result type
- **Clear UX** – Different messages for short queries, no results, and generic errors
- **Graceful degradation** – Core UI remains usable even if API calls fail

### Possible Production Enhancements

For a full production system, I would consider:

- **TanStack Query** – Advanced caching, synchronization, and background refetching
- **Stronger error handling** – Error boundaries, retry logic, better reporting
- **Test expansion**:
  - Component tests (React Testing Library)
  - E2E tests (Playwright/Cypress)
- **Monitoring & analytics** – Web Vitals, error tracking (e.g., Sentry), usage analytics
- **API rate limiting** – For server-side search endpoints
- **Advanced search tools** – Filtering by class/component/version/date range
- **Search history** – Recent and saved searches
- **Pagination/virtualization** – For very large datasets

### Testing & Quality Assurance

- ✅ Accessibility considerations implemented (semantic HTML, proper labels, keyboard navigation)
- ✅ Cross-browser tested (Chrome, Firefox, Safari)
- ✅ Responsive design tested on mobile, tablet, and desktop screen sizes
- ✅ Unit tests for core business logic and utilities
- ✅ Type safety enforced throughout with TypeScript strict mode

### Code Organization

```
src/
├── app/                  # Next.js App Router
│   ├── api/               # API routes
│   └── page.tsx           # Home page
├── components/           # React components
│   ├── lab-tests/         # Lab test specific components
│   └── ui/                # Reusable UI components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions and services
│   ├── debounce/          # Debounce utility with tests
│   ├── result/            # Result type implementation
│   ├── smart-search/      # Fuzzy search algorithm
│   └── sort-by-date/      # Date sorting utility
├── domain/               # Business logic
│   └── lab-tests          # Available lab tests search
└── types/                # common type definitions
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run Biome linter
npm run format   # Format code with Biome
npm run test     # Run Jest tests
```

## Technology Stack

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Linting/Formatting**: Biome
- **Testing**: Jest + React Testing Library
- **Internationalization**: next-intl
- **Search Algorithm**: Damerau-Levenshtein distance
