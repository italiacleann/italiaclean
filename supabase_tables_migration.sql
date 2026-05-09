-- ============================================================
-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- 1. CONTACT MESSAGES TABLE
--    Stores submissions from the Contact page form
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT        NOT NULL,
  email       TEXT        NOT NULL,
  phone       TEXT,
  subject     TEXT,
  message     TEXT        NOT NULL,
  status      TEXT        NOT NULL DEFAULT 'unread',
  admin_notes TEXT,
  replied_by  TEXT,
  reply_sent_at TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-update updated_at on row changes
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS contact_messages_updated_at ON contact_messages;
CREATE TRIGGER contact_messages_updated_at
  BEFORE UPDATE ON contact_messages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS: allow anonymous inserts (contact form), admin reads via service role
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_anon_insert_contact" ON contact_messages;
CREATE POLICY "allow_anon_insert_contact"
  ON contact_messages FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "allow_service_role_all_contact" ON contact_messages;
CREATE POLICY "allow_service_role_all_contact"
  ON contact_messages FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);


-- ============================================================
-- 2. GET QUOTES TABLE
--    Stores submissions from the /get-quote page form
-- ============================================================
CREATE TABLE IF NOT EXISTS get_quotes (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name           TEXT        NOT NULL,
  email          TEXT        NOT NULL,
  service        TEXT        NOT NULL,
  message        TEXT,
  area           TEXT        NOT NULL,
  preferred_date DATE,
  preferred_time TEXT,
  status         TEXT        NOT NULL DEFAULT 'new',
  admin_notes    TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS get_quotes_updated_at ON get_quotes;
CREATE TRIGGER get_quotes_updated_at
  BEFORE UPDATE ON get_quotes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

ALTER TABLE get_quotes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_anon_insert_quote" ON get_quotes;
CREATE POLICY "allow_anon_insert_quote"
  ON get_quotes FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "allow_service_role_all_quotes" ON get_quotes;
CREATE POLICY "allow_service_role_all_quotes"
  ON get_quotes FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);


-- ============================================================
-- Done! Both tables are created with:
--   - UUID primary keys
--   - auto-managed updated_at timestamps
--   - Row Level Security (anon inserts, service_role full access)
-- ============================================================
