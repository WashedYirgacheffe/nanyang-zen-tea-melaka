-- Cloudflare D1 Schema for Nanyang Zen Tea & Incense Heritage Center
-- Non-profit visit reservations & complimentary tea/incense affinity requests

CREATE TABLE IF NOT EXISTS visit_bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  locale TEXT NOT NULL DEFAULT 'zh',
  name TEXT NOT NULL,
  guests INTEGER NOT NULL DEFAULT 1,
  program TEXT NOT NULL,
  preferred_date TEXT,
  contact TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS affinity_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  locale TEXT NOT NULL DEFAULT 'zh',
  item_id TEXT NOT NULL,
  item_name TEXT NOT NULL,
  pickup_method TEXT NOT NULL,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
