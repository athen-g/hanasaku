-- ============================================================
-- HANASAKU 花咲く — Complete Supabase Schema + RLS Policies
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────
-- TABLE: profiles
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id                        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id                   UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name                      TEXT NOT NULL,
  dob                       DATE,
  avatar_url                TEXT,
  account_type              TEXT NOT NULL DEFAULT 'primary' CHECK (account_type IN ('primary', 'partner')),
  avg_cycle_length          INTEGER NOT NULL DEFAULT 28,
  avg_period_duration       INTEGER NOT NULL DEFAULT 5,
  last_period_start         DATE,
  flow_preference           TEXT DEFAULT 'medium' CHECK (flow_preference IN ('light', 'medium', 'heavy')),
  conditions                TEXT[] DEFAULT '{}',
  fertility_tracking_enabled BOOLEAN NOT NULL DEFAULT true,
  preferred_language        TEXT NOT NULL DEFAULT 'en',
  theme                     TEXT NOT NULL DEFAULT 'sakura',
  created_at                TIMESTAMPTZ DEFAULT NOW(),
  updated_at                TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own profile"
  ON public.profiles FOR DELETE
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- TABLE: partner_access
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.partner_access (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  primary_user_id   UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  partner_user_id   UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  permission_level  TEXT NOT NULL DEFAULT 'view_only'
                    CHECK (permission_level IN ('view_only','full_insights')),
  is_active         BOOLEAN NOT NULL DEFAULT false,
  status            TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','accepted','declined')),
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  last_accessed_at  TIMESTAMPTZ,
  UNIQUE(primary_user_id, partner_user_id)
);

ALTER TABLE public.partner_access ENABLE ROW LEVEL SECURITY;

-- Primary user: full CRUD on their own rows
CREATE POLICY "Primary user full access to own partner_access rows"
  ON public.partner_access FOR ALL
  USING (auth.uid() = primary_user_id)
  WITH CHECK (auth.uid() = primary_user_id);

-- Partner: can read rows where they are the partner
CREATE POLICY "Partner can read their own access rows"
  ON public.partner_access FOR SELECT
  USING (auth.uid() = partner_user_id);

-- Partner: can update status (accept/decline) on their rows
CREATE POLICY "Partner can update status on their rows"
  ON public.partner_access FOR UPDATE
  USING (auth.uid() = partner_user_id)
  WITH CHECK (auth.uid() = partner_user_id);

-- Enable Realtime on partner_access
ALTER PUBLICATION supabase_realtime ADD TABLE public.partner_access;


-- ─────────────────────────────────────────
-- TABLE: cycles
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.cycles (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  start_date       DATE NOT NULL,
  end_date         DATE,
  cycle_length     INTEGER,
  period_duration  INTEGER,
  flow_intensity   TEXT CHECK (flow_intensity IN ('light', 'medium', 'heavy', 'spotting')),
  notes            TEXT,
  data_source      TEXT NOT NULL DEFAULT 'manual'
                   CHECK (data_source IN ('manual','clue_import','flo_import','apple_health_import','csv_import')),
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, start_date)
);

ALTER TABLE public.cycles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own cycles"
  ON public.cycles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Partners can view cycles with full_insights permission"
  ON public.cycles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.partner_access pa
      WHERE pa.partner_user_id = auth.uid()
        AND pa.primary_user_id = cycles.user_id
        AND pa.is_active = true
        AND pa.status = 'accepted'
        AND pa.permission_level = 'full_insights'
    )
  );

CREATE POLICY "Partners can view cycles with view_only permission"
  ON public.cycles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.partner_access pa
      WHERE pa.partner_user_id = auth.uid()
        AND pa.primary_user_id = cycles.user_id
        AND pa.is_active = true
        AND pa.status = 'accepted'
    )
  );

CREATE POLICY "Users can insert own cycles"
  ON public.cycles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cycles"
  ON public.cycles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own cycles"
  ON public.cycles FOR DELETE
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- TABLE: daily_logs
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.daily_logs (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id          UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  date             DATE NOT NULL,
  flow_intensity   TEXT CHECK (flow_intensity IN ('none','spotting','light','medium','heavy')),
  mood             TEXT,
  symptoms         TEXT[] DEFAULT '{}',
  notes            TEXT,
  cervical_mucus   TEXT CHECK (cervical_mucus IN ('dry','sticky','creamy','watery','egg_white')),
  bbt              DECIMAL(4,2),
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, date)
);

ALTER TABLE public.daily_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own daily_logs"
  ON public.daily_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Partners with full_insights can view daily_logs"
  ON public.daily_logs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.partner_access pa
      WHERE pa.partner_user_id = auth.uid()
        AND pa.primary_user_id = daily_logs.user_id
        AND pa.is_active = true
        AND pa.status = 'accepted'
        AND pa.permission_level = 'full_insights'
    )
  );

CREATE POLICY "Users can insert own daily_logs"
  ON public.daily_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily_logs"
  ON public.daily_logs FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own daily_logs"
  ON public.daily_logs FOR DELETE
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- TABLE: settings
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.settings (
  id                        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id                   UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  theme                     TEXT NOT NULL DEFAULT 'sakura' CHECK (theme IN ('sakura','grape','matrix')),
  notification_preferences  JSONB DEFAULT '{
    "period_reminder": true,
    "fertile_window": true,
    "daily_log_reminder": true,
    "medication_reminders": true
  }'::jsonb,
  created_at                TIMESTAMPTZ DEFAULT NOW(),
  updated_at                TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own settings"
  ON public.settings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own settings"
  ON public.settings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own settings"
  ON public.settings FOR UPDATE
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- TABLE: medications
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.medications (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id             UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name                TEXT NOT NULL,
  dosage              TEXT,
  frequency           TEXT NOT NULL DEFAULT 'daily'
                      CHECK (frequency IN ('daily','specific_days','cycle_phase')),
  reminder_time       TIME,
  cycle_phase_trigger TEXT CHECK (cycle_phase_trigger IN ('menstrual','follicular','ovulation','luteal')),
  specific_days       INTEGER[],  -- day numbers (1=Mon..7=Sun) for specific_days frequency
  start_date          DATE,
  end_date            DATE,
  notes               TEXT,
  is_active           BOOLEAN NOT NULL DEFAULT true,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.medications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own medications"
  ON public.medications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own medications"
  ON public.medications FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own medications"
  ON public.medications FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own medications"
  ON public.medications FOR DELETE
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- TABLE: medication_logs
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.medication_logs (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id        UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  medication_id  UUID NOT NULL REFERENCES public.medications(id) ON DELETE CASCADE,
  taken_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  was_taken      BOOLEAN NOT NULL DEFAULT true,
  notes          TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.medication_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own medication_logs"
  ON public.medication_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own medication_logs"
  ON public.medication_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own medication_logs"
  ON public.medication_logs FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own medication_logs"
  ON public.medication_logs FOR DELETE
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- FUNCTION: auto-update updated_at
-- ─────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_daily_logs_updated_at
  BEFORE UPDATE ON public.daily_logs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_settings_updated_at
  BEFORE UPDATE ON public.settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_medications_updated_at
  BEFORE UPDATE ON public.medications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ─────────────────────────────────────────
-- STORAGE BUCKET: avatars (private)
-- ─────────────────────────────────────────
-- Run in Supabase Dashboard → Storage → New Bucket
-- Name: avatars
-- Public: false (private, use signed URLs)
-- 
-- Storage Policy (via Dashboard or SQL):
-- INSERT: auth.uid()::text = (storage.foldername(name))[1]
-- SELECT: auth.uid()::text = (storage.foldername(name))[1]
-- UPDATE: auth.uid()::text = (storage.foldername(name))[1]
-- DELETE: auth.uid()::text = (storage.foldername(name))[1]

-- ─────────────────────────────────────────
-- INDEXES for performance
-- ─────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_cycles_user_id       ON public.cycles(user_id);
CREATE INDEX IF NOT EXISTS idx_cycles_start_date    ON public.cycles(start_date);
CREATE INDEX IF NOT EXISTS idx_daily_logs_user_id   ON public.daily_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_logs_date      ON public.daily_logs(date);
CREATE INDEX IF NOT EXISTS idx_partner_access_primary ON public.partner_access(primary_user_id);
CREATE INDEX IF NOT EXISTS idx_partner_access_partner ON public.partner_access(partner_user_id);
CREATE INDEX IF NOT EXISTS idx_medications_user_id  ON public.medications(user_id);
CREATE INDEX IF NOT EXISTS idx_med_logs_user_id     ON public.medication_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_med_logs_med_id      ON public.medication_logs(medication_id);
