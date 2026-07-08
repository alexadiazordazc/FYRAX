-- FYRA: Row Level Security Policies for Supabase
-- Run after Prisma migrations on Supabase PostgreSQL

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE fiscal_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE merchants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_settings ENABLE ROW LEVEL SECURITY;

-- Users: users can read/update their own record
CREATE POLICY "users_select_own" ON users
  FOR SELECT USING (auth.uid()::text = id::text);

CREATE POLICY "users_update_own" ON users
  FOR UPDATE USING (auth.uid()::text = id::text);

CREATE POLICY "users_insert_own" ON users
  FOR INSERT WITH CHECK (auth.uid()::text = id::text);

-- Fiscal profiles: full CRUD on own profile
CREATE POLICY "fiscal_profiles_select_own" ON fiscal_profiles
  FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "fiscal_profiles_insert_own" ON fiscal_profiles
  FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "fiscal_profiles_update_own" ON fiscal_profiles
  FOR UPDATE USING (auth.uid()::text = user_id::text);

CREATE POLICY "fiscal_profiles_delete_own" ON fiscal_profiles
  FOR DELETE USING (auth.uid()::text = user_id::text);

-- Merchants: read-only for authenticated users
CREATE POLICY "merchants_select_authenticated" ON merchants
  FOR SELECT TO authenticated USING (true);

-- Tickets: full CRUD on own tickets
CREATE POLICY "tickets_select_own" ON tickets
  FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "tickets_insert_own" ON tickets
  FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "tickets_update_own" ON tickets
  FOR UPDATE USING (auth.uid()::text = user_id::text);

CREATE POLICY "tickets_delete_own" ON tickets
  FOR DELETE USING (auth.uid()::text = user_id::text);

-- Invoices: full CRUD on own invoices
CREATE POLICY "invoices_select_own" ON invoices
  FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "invoices_insert_own" ON invoices
  FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "invoices_update_own" ON invoices
  FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Notifications: read/update own notifications
CREATE POLICY "notifications_select_own" ON notifications
  FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "notifications_update_own" ON notifications
  FOR UPDATE USING (auth.uid()::text = user_id::text);

-- Notification settings: full CRUD on own settings
CREATE POLICY "notification_settings_select_own" ON notification_settings
  FOR SELECT USING (auth.uid()::text = user_id::text);

CREATE POLICY "notification_settings_insert_own" ON notification_settings
  FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

CREATE POLICY "notification_settings_update_own" ON notification_settings
  FOR UPDATE USING (auth.uid()::text = user_id::text);
