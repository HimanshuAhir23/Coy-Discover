-- Coy Discover Database Schema
-- SQLite with WAL mode for concurrent read safety

PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

-- Users table: holds the logged-in user (is_current=1) and all mock profiles
CREATE TABLE IF NOT EXISTS users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT    NOT NULL,
  age        INTEGER NOT NULL CHECK(age >= 18 AND age <= 99),
  photo      TEXT    NOT NULL,
  bio        TEXT,
  city       TEXT,
  college    TEXT,
  interests  TEXT,          -- JSON array e.g. '["Coffee","Travel"]'
  is_current INTEGER NOT NULL DEFAULT 0
);

-- Swipes table: records every like/pass decision
-- UNIQUE constraint prevents duplicate swipes for the same pair
CREATE TABLE IF NOT EXISTS swipes (
  id         INTEGER  PRIMARY KEY AUTOINCREMENT,
  swiper_id  INTEGER  NOT NULL,
  swiped_id  INTEGER  NOT NULL,
  action     TEXT     NOT NULL CHECK(action IN ('like', 'pass')),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(swiper_id, swiped_id),
  FOREIGN KEY(swiper_id) REFERENCES users(id),
  FOREIGN KEY(swiped_id) REFERENCES users(id)
);

-- Matches table: denormalized mutual matches for fast lookup
-- user1_id is always < user2_id to enforce a single canonical row per pair
CREATE TABLE IF NOT EXISTS matches (
  id         INTEGER  PRIMARY KEY AUTOINCREMENT,
  user1_id   INTEGER  NOT NULL,
  user2_id   INTEGER  NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user1_id, user2_id),
  FOREIGN KEY(user1_id) REFERENCES users(id),
  FOREIGN KEY(user2_id) REFERENCES users(id),
  CHECK(user1_id < user2_id)
);

-- Index for fast feed queries (exclude already-swiped profiles)
CREATE INDEX IF NOT EXISTS idx_swipes_swiper ON swipes(swiper_id);

-- Index for fast match lookups
CREATE INDEX IF NOT EXISTS idx_matches_user1 ON matches(user1_id);
CREATE INDEX IF NOT EXISTS idx_matches_user2 ON matches(user2_id);
