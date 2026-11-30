# 💕 Coy Discover

A swipe-based discovery feature built as a standalone web app for the **Coy SDE Intern Assignment**. It replicates Bumble/Tinder-style discovery with Coy's core privacy promise: **likes are never revealed unless mutual**.

## 🏗️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React.js + Vite, Tailwind CSS v4  |
| Animations| Framer Motion                     |
| Routing   | React Router v7                   |
| Backend   | Node.js + Express                 |
| Database  | SQLite (via sql.js)               |
| Design    | Google Stitch UI export           |

## 📁 Project Structure

```
Coy Discover/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── api/            # API client (fetchFeed, sendSwipe, fetchMatches)
│   │   ├── components/
│   │   │   ├── discover/   # ProfileCard, CardStack, SwipeControls, MatchModal, EmptyFeed
│   │   │   ├── layout/     # AppShell, Sidebar, Header, BottomNav
│   │   │   └── shared/     # LoadingState, ErrorState
│   │   ├── hooks/          # useFeed, useMatches
│   │   └── pages/          # HomeView, DiscoverView, MatchesView
│   └── vite.config.js      # Dev server + API proxy
├── server/                 # Express backend
│   ├── db/
│   │   ├── schema.sql      # SQLite schema
│   │   ├── database.js     # sql.js wrapper (better-sqlite3-compatible API)
│   │   └── seed.js         # Seeds 31 users + demo swipe data
│   ├── middleware/          # currentUser, validate, errorHandler
│   ├── routes/             # feed.js, swipe.js, matches.js
│   └── server.js           # Express entry point
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ (tested with v24.2.0)
- **npm** v9+

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/coy-discover.git
cd coy-discover

# 2. Install backend dependencies
cd server
npm install

# 3. Seed the database
node db/seed.js

# 4. Install frontend dependencies
cd ../client
npm install
```

### Running

```bash
# Terminal 1 — Start backend (port 3001)
cd server
node server.js

# Terminal 2 — Start frontend (port 5173)
cd client
npm run dev
```

Then open **http://localhost:5173** in your browser.

## 📡 API Documentation

### `GET /api/feed`

Returns profiles the logged-in user has not yet swiped on.

**Response:**
```json
{
  "profiles": [
    {
      "id": 2,
      "name": "Ananya",
      "age": 22,
      "photo": "https://i.pravatar.cc/400?img=5",
      "bio": "Coffee enthusiast...",
      "city": "Indore",
      "college": "Medi-Caps University",
      "interests": ["Coffee", "Travel", "Cinema"]
    }
  ],
  "remaining": 25
}
```

### `POST /api/swipe`

Records a like or pass. Returns whether it created a match.

**Request:**
```json
{
  "profileId": 2,
  "action": "like"  // or "pass"
}
```

**Response (match):**
```json
{
  "success": true,
  "action": "like",
  "match": true,
  "matchedProfile": { "id": 2, "name": "Ananya", ... }
}
```

**Response (no match):**
```json
{
  "success": true,
  "action": "pass",
  "match": false,
  "matchedProfile": null
}
```

**Error responses:** `400` (validation), `404` (profile not found), `409` (duplicate swipe)

### `GET /api/matches`

Returns the user's mutual matches only.

**Response:**
```json
{
  "matches": [
    {
      "id": 1,
      "matchedAt": "2026-11-29 12:00:00",
      "profile": { "id": 2, "name": "Ananya", ... }
    }
  ],
  "total": 1
}
```

## 🌱 Seed Data Strategy

| Group | Profiles | Behavior |
|-------|----------|----------|
| Incoming likes | #2–#9 (8 profiles) | Already liked Kabir → instant match when swiped right |
| Outgoing likes | #10–#12 (3 profiles) | Kabir already liked them → no match (one-sided) |
| Already passed | #13–#14 (2 profiles) | Kabir already passed → excluded from feed |
| Undiscovered | #15–#31 (17 profiles) | Fresh profiles in the feed |

This creates **25 profiles in the feed** with **8 match opportunities** for demo.

## 🔒 Privacy Enforcement

Coy's core promise: **never reveal who has liked you unless it's mutual**.

- The `/api/feed` endpoint returns profiles without any indication of incoming likes.
- The `/api/swipe` endpoint only returns `match: true` when BOTH users have liked each other.
- The `/api/matches` endpoint only returns confirmed mutual matches.
- One-sided likes are **never exposed** through any API response.
- All privacy logic is enforced **on the backend**, not the frontend.

## 🎨 Design System

Built following the **Google Stitch "Warm Tactile Discovery"** design export:

- **Primary:** `#AE263A` (deep coral)
- **Background:** `#FAF8F6` (porcelain)
- **Typography:** Plus Jakarta Sans (display) + Inter (labels)
- **Icons:** Material Symbols Outlined
- **Card radius:** 28px mobile, 32px desktop
- **Sidebar:** 280px fixed on desktop
- **Bottom nav:** 68px with backdrop blur on mobile

## ✅ Part A — Feature Suggestions

### 1. Voice Notes on Profiles

**What:** Allow users to add a short (10–15 second) voice intro to their profile that plays when someone views their card.

**Why:** Text bios feel impersonal. A voice note lets users convey personality, humor, and warmth — things that photos and text can't capture. It builds a stronger emotional connection before matching, leading to higher-quality matches and better first conversations. Apps like Hinge have shown that voice prompts significantly increase match rates.

### 2. "Slow Mode" / Intentional Discovery

**What:** Instead of an unlimited swipe feed, limit users to 5–10 curated profiles per day. Each profile gets a richer presentation (multiple photos, full prompts, voice note).

**Why:** Unlimited swiping leads to decision fatigue and superficial evaluation — the opposite of Coy's brand promise of meaningful connection. A daily cap forces users to be intentional about every swipe, increasing match quality and engagement per session. It also creates healthy anticipation ("new profiles at 9 AM") and aligns with Coy's privacy-first, trust-focused positioning.

## ✅ Assignment Requirement Checklist

| # | Requirement | Status | Implementation |
|---|------------|--------|----------------|
| 1 | 30+ mock profiles | ✅ | 30 profiles seeded in `server/db/seed.js` |
| 2 | Name, age, photo, bio, city/college, interests | ✅ | All fields in schema + seed data |
| 3 | Pre-seeded incoming likes for demo matches | ✅ | 8 profiles have liked current user |
| 4 | Show one profile card at a time | ✅ | `CardStack` + `ProfileCard` components |
| 5 | Swipe right = like, left = pass | ✅ | Framer Motion drag gestures |
| 6 | Mobile drag gestures | ✅ | Touch-based drag on `ProfileCard` |
| 7 | Desktop action buttons | ✅ | `SwipeControls` with Like/Pass buttons |
| 8 | Smooth card animations | ✅ | Framer Motion spring physics |
| 9 | Swiped profile never reappears | ✅ | SQL exclusion in `/api/feed` + frontend state |
| 10 | Empty state when no profiles left | ✅ | `EmptyFeed` component |
| 11 | Match on mutual like | ✅ | Backend transaction in `/api/swipe` |
| 12 | "It's a Match!" screen | ✅ | `MatchModal` with animation |
| 13 | Matches view listing mutual matches | ✅ | `MatchesView` page |
| 14 | Never reveal non-mutual likes | ✅ | Backend-only privacy enforcement |
| 15 | `GET /feed` API | ✅ | `server/routes/feed.js` |
| 16 | `POST /swipe` API | ✅ | `server/routes/swipe.js` |
| 17 | `GET /matches` API | ✅ | `server/routes/matches.js` |
| 18 | Persistence across page reloads | ✅ | SQLite file-based storage |
| 19 | Tab bar with Home + Discover | ✅ | `BottomNav` + `Sidebar` + React Router |
| 20 | Home tab blank placeholder | ✅ | `HomeView` component |

## 📄 License

Built for the Coy SDE Intern Assignment. Not for commercial use.
