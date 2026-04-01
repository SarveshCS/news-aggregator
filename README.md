# News Aggregator

A full-stack college project that collects news from multiple RSS sources, categorizes and deduplicates articles, stores them in PostgreSQL (Neon), and presents them through a clean Next.js web UI.

This README is intentionally detailed so it can be reused as reference material while preparing the final report and viva.

## 1. Project Objective

The goal of this project is to build a practical news aggregation system that can:

- fetch news from multiple public RSS feeds,
- normalize and store articles in a database,
- organize content by category and time range,
- highlight conflict-related articles,
- provide a responsive interface for browsing.

## 2. Problem Statement

Users often need to visit multiple websites to stay updated. This project solves that by combining data from many sources in one place and offering basic intelligence (tagging + deduplication) to improve readability.

## 3. Tech Stack

- Frontend and backend framework: Next.js 16 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS v4
- Database: Neon PostgreSQL via `@neondatabase/serverless`
- RSS parsing: `rss-parser`
- Icons: `react-icons`

## 4. Key Features

- Multi-source RSS ingestion
- Category-wise browsing (India, Global, Tech, Business, Sports)
- Time-based archive filters (Today, Last 30 Days, This Year)
- Conflict-focused section based on tags
- Deduplication using content hash
- Article detail page with source link
- First-load auto-fetch when database is empty
- Responsive UI (mobile-first grid)

## 5. High-Level Architecture

The system has three layers:

1. Ingestion and processing layer
	- Fetches RSS feeds
	- Extracts title, description, image, publish time, link
	- Assigns tags using keyword rules
	- Generates content hash for deduplication

2. Data access layer
	- Creates the `news` table (if not present)
	- Inserts unique records using `ON CONFLICT (content_hash) DO NOTHING`
	- Exposes query helpers for latest news, archive, conflicts, and single article

3. Presentation layer
	- Next.js pages and reusable components
	- API routes for fetch/archive/latest access
	- Client interactions for refresh and filters

## 6. End-to-End Data Flow

1. `POST /api/news/fetch` is triggered manually (button) or automatically on first empty load.
2. RSS feeds are fetched and normalized in `src/lib/rss.ts`.
3. Tags are assigned in `src/lib/tagging.ts`.
4. Content hash is generated and in-memory dedupe is applied in `src/lib/dedupe.ts`.
5. Articles are inserted through `src/db/queries.ts`.
6. UI pages request data from DB query functions or API routes.

## 7. Project Structure

```text
src/
  app/
	 api/
		news/
		  route.ts           # latest news + conflicts
		  fetch/route.ts     # fetch + process + store
		  archive/route.ts   # archive by time range
	 archive/page.tsx       # archive UI
	 article/[id]/page.tsx  # article details UI
	 news/[category]/page.tsx
	 page.tsx               # home page
	 layout.tsx
	 not-found.tsx
  components/
	 Navbar.tsx
	 FetchButton.tsx
	 AutoFetch.tsx
	 NewsList.tsx
	 NewsCard.tsx
  db/
	 schema.ts              # table init
	 queries.ts             # insert/select queries
  lib/
	 rss.ts                 # RSS parsing/normalization
	 tagging.ts             # keyword tagging
	 dedupe.ts              # hashing + duplicate removal
```

## 8. Database Design

Table: `news`

- `id` (SERIAL, primary key)
- `title` (TEXT, required)
- `description` (TEXT)
- `url` (TEXT)
- `source` (TEXT)
- `image` (TEXT)
- `category` (TEXT, default `general`)
- `tags` (TEXT[])
- `content_hash` (TEXT, unique)
- `published_at` (TIMESTAMPTZ)
- `created_at` (TIMESTAMPTZ)

Reason for unique key:

- `content_hash` prevents duplicate storage when the same story appears across feeds.

## 9. API Reference

### GET `/api/news`

Returns latest news and conflict news.

Query params:

- `category` (optional): `all`, `india`, `global`, `tech`, `business`, `sports`

### POST `/api/news/fetch`

Fetches all configured RSS feeds, processes them, and stores new items.

Response includes:

- total fetched count
- stored new count

### GET `/api/news/archive`

Returns time-filtered news.

Query params:

- `range` (required): `today`, `30days`, `year`

## 10. Frontend Routes

- `/` - home page with latest news and conflict highlights
- `/news/[category]` - category-specific list page
- `/archive` - time-filtered archive page
- `/article/[id]` - detailed view of one article

## 11. Setup and Run

### Prerequisites

- Node.js 20+ recommended
- npm
- Neon PostgreSQL database URL

### Environment

1. Copy environment template:

```bash
copy .env.example .env
```

2. Set database URL in `.env`:

```env
DATABASE_URL=your_neon_connection_string
```

### Install and run

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

## 12. Build and Quality Checks

```bash
npm run lint
npm run build
npm run start
```

The project has been validated with successful lint and production build.

## 13. Important Design Choices (for Viva)

1. Chose keyword tagging instead of ML/NLP
	- Easier to explain
	- Fast and deterministic
	- Sufficient for project scope

2. Chose hash-based deduplication
	- Better than simple title comparison
	- Handles punctuation/word-order differences after normalization

3. Chose Neon serverless driver without ORM
	- Lightweight stack
	- Reduced complexity for college project

4. Chose App Router architecture
	- Clear separation between pages, APIs, and utilities

## 14. Known Limitations

- Tagging is rule-based and may miss semantic context.
- Feed quality depends on third-party RSS data consistency.
- No user authentication or personalization (out of scope).
- No background scheduler yet (fetch is manual/first-load based).

## 15. Future Enhancements

- Add cron-based scheduled fetch
- Add search and sorting controls
- Add pagination for large archives
- Add sentiment/trend analytics
- Add user preferences/bookmarks

## 16. Report Writing Guide (How to Reuse This README)

You can directly reuse sections while writing the report:

- Introduction: Sections 1 and 2
- Objectives and features: Sections 3 and 4
- System design: Sections 5, 6, and 7
- Database and API design: Sections 8 and 9
- Implementation details: Sections 10, 11, and 13
- Testing/validation: Section 12
- Limitations and future work: Sections 14 and 15

## 17. Submission Notes

- This project is intentionally kept moderate in complexity for clear viva explanation.
- Core modules are separated and easy to demonstrate: RSS fetch, tagging, dedupe, DB storage, and UI rendering.
