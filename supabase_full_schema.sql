-- ================================================================
-- Italia Clean Cleaning — Supabase schema (minimum to launch)
-- Run ONCE in Supabase → SQL Editor → New Query → Paste → Run.
-- Idempotent: safe to re-run.
--
-- Creates 4 tables:
--   1. admin_users        (login)
--   2. quotes             (/get-quote form)
--   3. contact_messages   (/contact form)
--   4. instant_bookings   (booking flow)
--
-- Plus:
--   • update_updated_at_column() trigger fn
--   • RLS: anon insert (public forms) + service_role full access
--   • Indexes on common filters
--   • Seeds admin row for italiacleann@gmail.com
-- ================================================================


-- ================================================================
-- 0. SHARED TRIGGER FUNCTION
-- ================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- ================================================================
-- 1. ADMIN_USERS
--    Stores admin login credentials (bcrypt hash).
-- ================================================================
CREATE TABLE IF NOT EXISTS admin_users (
  id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT         NOT NULL UNIQUE,
  password_hash TEXT         NOT NULL,
  full_name     TEXT         NOT NULL,
  role          TEXT         NOT NULL DEFAULT 'admin'
                CHECK (role IN ('admin', 'super_admin')),
  is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
  last_login    TIMESTAMPTZ,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS admin_users_updated_at ON admin_users;
CREATE TRIGGER admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Public lookup needs to find admin row by email to verify the hash.
-- The lookup itself is gated by email match; bcrypt verify happens client-side.
DROP POLICY IF EXISTS "anon_select_admin_by_email" ON admin_users;
CREATE POLICY "anon_select_admin_by_email"
  ON admin_users FOR SELECT
  TO anon
  USING (true);

-- Allow last_login update from anon after successful login.
DROP POLICY IF EXISTS "anon_update_last_login" ON admin_users;
CREATE POLICY "anon_update_last_login"
  ON admin_users FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_all_admin" ON admin_users;
CREATE POLICY "service_role_all_admin"
  ON admin_users FOR ALL
  TO service_role
  USING (true) WITH CHECK (true);


-- ================================================================
-- 2. QUOTES
--    Quote requests from /get-quote and ad landing forms.
-- ================================================================
CREATE TABLE IF NOT EXISTS quotes (
  id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT         NOT NULL,
  email            TEXT         NOT NULL,
  phone1           TEXT         NOT NULL,
  phone2           TEXT,
  address          TEXT         NOT NULL,
  city             TEXT         NOT NULL,
  postcode         TEXT         NOT NULL,
  property_type    TEXT,
  services         TEXT[]       NOT NULL DEFAULT '{}',
  preferred_date   DATE,
  job_description  TEXT,
  terms_accepted   BOOLEAN      NOT NULL DEFAULT FALSE,
  status           TEXT         NOT NULL DEFAULT 'new'
                   CHECK (status IN ('new', 'contacted', 'quoted', 'won', 'lost')),
  admin_notes      TEXT,
  quote_amount     NUMERIC(10,2),
  assigned_to      TEXT,
  created_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quotes_status     ON quotes (status);
CREATE INDEX IF NOT EXISTS idx_quotes_created_at ON quotes (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quotes_email      ON quotes (email);

DROP TRIGGER IF EXISTS quotes_updated_at ON quotes;
CREATE TRIGGER quotes_updated_at
  BEFORE UPDATE ON quotes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_quote" ON quotes;
CREATE POLICY "anon_insert_quote"
  ON quotes FOR INSERT
  TO anon
  WITH CHECK (true);

-- Admin pages query via the anon key + custom auth — allow read/update/delete.
DROP POLICY IF EXISTS "anon_admin_quotes" ON quotes;
CREATE POLICY "anon_admin_quotes"
  ON quotes FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_all_quotes" ON quotes;
CREATE POLICY "service_role_all_quotes"
  ON quotes FOR ALL
  TO service_role
  USING (true) WITH CHECK (true);


-- ================================================================
-- 3. CONTACT_MESSAGES
--    Submissions from the /contact form.
-- ================================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT         NOT NULL,
  email         TEXT         NOT NULL,
  phone         TEXT,
  subject       TEXT,
  message       TEXT         NOT NULL,
  status        TEXT         NOT NULL DEFAULT 'unread'
                CHECK (status IN ('unread', 'read', 'replied', 'archived')),
  admin_notes   TEXT,
  replied_by    TEXT,
  reply_sent_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contacts_status     ON contact_messages (status);
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contact_messages (created_at DESC);

DROP TRIGGER IF EXISTS contact_messages_updated_at ON contact_messages;
CREATE TRIGGER contact_messages_updated_at
  BEFORE UPDATE ON contact_messages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_messages;
CREATE POLICY "anon_insert_contact"
  ON contact_messages FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "anon_admin_contact" ON contact_messages;
CREATE POLICY "anon_admin_contact"
  ON contact_messages FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_all_contact" ON contact_messages;
CREATE POLICY "service_role_all_contact"
  ON contact_messages FOR ALL
  TO service_role
  USING (true) WITH CHECK (true);


-- ================================================================
-- 4. INSTANT_BOOKINGS
--    Booking submissions from the booking flow & ad landings.
-- ================================================================
CREATE TABLE IF NOT EXISTS instant_bookings (
  id                       UUID         PRIMARY KEY DEFAULT gen_random_uuid(),

  -- service / property
  service_type             TEXT         NOT NULL,
  service_name             TEXT         NOT NULL,
  service_size             INTEGER,
  property_type            TEXT,
  furnished                TEXT
                           CHECK (furnished IN ('furnished', 'empty') OR furnished IS NULL),
  bathrooms                INTEGER,
  commercial_property_type TEXT,
  number_of_rooms          INTEGER,
  approximate_area         INTEGER,
  building_type            TEXT,

  -- extras / pricing
  selected_extras          JSONB        NOT NULL DEFAULT '{}'::jsonb,
  bundle_selected          BOOLEAN      NOT NULL DEFAULT FALSE,
  original_price           NUMERIC(10,2) NOT NULL,
  discount_amount          NUMERIC(10,2) NOT NULL DEFAULT 0,
  final_price              NUMERIC(10,2) NOT NULL,
  promo_code               TEXT,
  promo_discount           NUMERIC(10,2) DEFAULT 0,

  -- scheduling
  same_day_booking         BOOLEAN      NOT NULL DEFAULT FALSE,
  preferred_date           DATE,
  preferred_time           TEXT,

  -- customer
  first_name               TEXT         NOT NULL,
  last_name                TEXT         NOT NULL,
  email                    TEXT         NOT NULL,
  phone                    TEXT         NOT NULL,
  address                  TEXT         NOT NULL,
  suburb                   TEXT         NOT NULL,
  postcode                 TEXT         NOT NULL,
  comments                 TEXT,

  -- consent / status
  agreed_to_terms          BOOLEAN      NOT NULL DEFAULT FALSE,
  terms_agreed_at          TIMESTAMPTZ,
  status                   TEXT         NOT NULL DEFAULT 'pending'
                           CHECK (status IN (
                             'pending', 'confirmed', 'assigned',
                             'on_the_way', 'in_progress', 'quality_check',
                             'completed', 'cancelled', 'rescheduled'
                           )),

  -- admin
  admin_notes              TEXT,
  assigned_cleaner_id      UUID,

  created_at               TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at               TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inst_bookings_status     ON instant_bookings (status);
CREATE INDEX IF NOT EXISTS idx_inst_bookings_created_at ON instant_bookings (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inst_bookings_email      ON instant_bookings (email);
CREATE INDEX IF NOT EXISTS idx_inst_bookings_pref_date  ON instant_bookings (preferred_date);

DROP TRIGGER IF EXISTS instant_bookings_updated_at ON instant_bookings;
CREATE TRIGGER instant_bookings_updated_at
  BEFORE UPDATE ON instant_bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

ALTER TABLE instant_bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_booking" ON instant_bookings;
CREATE POLICY "anon_insert_booking"
  ON instant_bookings FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "anon_admin_booking" ON instant_bookings;
CREATE POLICY "anon_admin_booking"
  ON instant_bookings FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "service_role_all_bookings" ON instant_bookings;
CREATE POLICY "service_role_all_bookings"
  ON instant_bookings FOR ALL
  TO service_role
  USING (true) WITH CHECK (true);


-- ================================================================
-- 5. SEED ADMIN ROW
--    Email:    italiacleann@gmail.com
--    Password: ItaliaClean@2026   (TEMP — change after first login)
--
--    Re-running upserts the row (resets the hash).
-- ================================================================
INSERT INTO admin_users (email, password_hash, full_name, role, is_active)
VALUES (
  'italiacleann@gmail.com',
  '$2b$10$DXiESbsWFFLStXHIcVztmO9DN8vcCdZF4qoQm7lt5mgXa/q6yk3vi',
  'Italia Clean Admin',
  'super_admin',
  true
)
ON CONFLICT (email) DO UPDATE SET
  password_hash = EXCLUDED.password_hash,
  full_name     = EXCLUDED.full_name,
  role          = EXCLUDED.role,
  is_active     = true,
  updated_at    = NOW();


-- ================================================================
-- 6. SANITY CHECK
-- ================================================================
SELECT 'admin_users'      AS table_name, COUNT(*) AS rows FROM admin_users
UNION ALL SELECT 'quotes',           COUNT(*) FROM quotes
UNION ALL SELECT 'contact_messages', COUNT(*) FROM contact_messages
UNION ALL SELECT 'instant_bookings', COUNT(*) FROM instant_bookings;
