-- ============================================================
-- Italia Clean — Admin User Seed
-- Email:    italiacleann@gmail.com
-- Password: ItaliaClean@2026   (TEMP — change after first login)
-- ============================================================
--
-- Run once in:  Supabase → SQL Editor → New Query → paste → Run.
-- Idempotent: re-running upserts the row (resets the password hash).
--
-- After login at /admin/login, rotate the password via the Settings page
-- (or by re-running this script with a freshly generated bcrypt hash).
-- ============================================================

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

-- Sanity check
SELECT id, email, full_name, role, is_active, last_login, created_at
FROM admin_users
WHERE email = 'italiacleann@gmail.com';
