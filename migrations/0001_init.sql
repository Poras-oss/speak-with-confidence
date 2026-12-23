-- Only the server reads and writes this database. Browsers never reach it directly.
-- Times are milliseconds since 1970.

CREATE TABLE profiles (
  user_id TEXT PRIMARY KEY,           -- Clerk user id
  premium_until INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);

CREATE TABLE payments (
  order_id TEXT PRIMARY KEY,          -- Razorpay order id
  user_id TEXT NOT NULL,
  amount INTEGER NOT NULL,            -- smallest unit: paise or cents
  currency TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid')),
  created_at INTEGER NOT NULL,
  paid_at INTEGER
);
CREATE INDEX payments_user ON payments (user_id, status, created_at);

CREATE TABLE sessions (
  id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  date INTEGER NOT NULL,
  mode TEXT NOT NULL,
  question TEXT NOT NULL,
  transcript TEXT NOT NULL,
  duration_sec INTEGER NOT NULL,
  feedback TEXT NOT NULL,             -- JSON
  PRIMARY KEY (user_id, id)
);
CREATE INDEX sessions_user_date ON sessions (user_id, date DESC);

-- A spoken session in progress, saved after every turn. One per user.
CREATE TABLE drafts (
  user_id TEXT PRIMARY KEY,
  draft TEXT NOT NULL,                -- JSON
  updated_at INTEGER NOT NULL
);

CREATE TABLE usage_daily (
  day TEXT NOT NULL,                  -- YYYY-MM-DD, UTC
  subject TEXT NOT NULL,              -- "user:<clerk id>" or "ip:<address>"
  kind TEXT NOT NULL,                 -- "chat" or "stt"
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, subject, kind)
);
