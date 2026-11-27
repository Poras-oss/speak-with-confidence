-- Usage metering and turn-by-turn session drafts.
-- Apply with `supabase db push` (or paste into the SQL editor).

-- ---------------------------------------------------------------------------
-- Daily usage counters, written only by the app server.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.usage_daily (
  subject TEXT NOT NULL,          -- "user:<clerk id>" or "ip:<address>"
  day DATE NOT NULL,
  kind TEXT NOT NULL,             -- "chat" or "stt"
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (subject, day, kind)
);

-- Atomically adds one to a counter and returns the new value.
CREATE OR REPLACE FUNCTION public.increment_usage(p_subject TEXT, p_day DATE, p_kind TEXT)
RETURNS INTEGER
LANGUAGE sql
AS $$
  INSERT INTO public.usage_daily (subject, day, kind, count)
  VALUES (p_subject, p_day, p_kind, 1)
  ON CONFLICT (subject, day, kind)
  DO UPDATE SET count = public.usage_daily.count + 1
  RETURNING count;
$$;

-- Only the service role may touch the counters. Without this, anyone holding the
-- public anon key could reset their own usage.
ALTER TABLE public.usage_daily ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.usage_daily FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.increment_usage(TEXT, DATE, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_usage(TEXT, DATE, TEXT) TO service_role;

-- ---------------------------------------------------------------------------
-- In-progress spoken sessions, saved after every turn so a crash or closed tab
-- never loses the conversation. Removed once the report has been generated.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.session_drafts (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  mode TEXT NOT NULL,
  label TEXT NOT NULL DEFAULT '',
  started_at BIGINT NOT NULL,
  turns JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS session_drafts_user_idx ON public.session_drafts (user_id, updated_at DESC);

-- Like session_history, this table is written from the browser with the anon key
-- and has no row level security yet. Enable it together with the other tables
-- once the Clerk + Supabase JWT integration is configured.
