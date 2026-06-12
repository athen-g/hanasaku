# 🌸 HANASAKU 花咲く — Complete Hosting & Deployment Guide

---

## STEP 1 — Create Your Supabase Project

1. Go to https://supabase.com and sign in (free tier works fine)
2. Click **New Project**
3. Fill in:
   - **Name**: hanasaku
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to your users (e.g. Singapore for India)
4. Click **Create New Project** — wait ~2 minutes

---

## STEP 2 — Run the Database Schema

1. In your Supabase project, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Open `supabase/schema.sql` from this project
4. Paste the entire contents → click **Run**
5. You should see: *"Success. No rows returned"*

6. **Also run the RPC function**: Open a new query, paste contents of `supabase/rpc_partner_lookup.sql` → **Run**

---

## STEP 3 — Enable Row Level Security (verify)

1. Go to **Authentication → Policies** in Supabase
2. Confirm RLS shows as **ENABLED** on all these tables:
   - `profiles` ✅
   - `cycles` ✅
   - `daily_logs` ✅
   - `settings` ✅
   - `partner_access` ✅
   - `medications` ✅
   - `medication_logs` ✅
3. If any show disabled, run: `ALTER TABLE public.[table_name] ENABLE ROW LEVEL SECURITY;`

---

## STEP 4 — Enable Supabase Realtime

1. Go to **Database → Replication** in Supabase
2. Click on **Supabase Realtime** publication
3. Make sure **partner_access** table is toggled **ON**
4. Click **Save**

This enables the live partner request notifications without page refresh.

---

## STEP 5 — Create Storage Bucket

1. Go to **Storage** in Supabase sidebar
2. Click **New bucket**
3. Set:
   - **Name**: `avatars`
   - **Public bucket**: ❌ OFF (keep private — use signed URLs)
4. Click **Create bucket**

5. Go to **Storage → Policies** → select `avatars` bucket
6. Click **New Policy** → **For full customization** → add these 4 policies:

**INSERT policy:**
```sql
(storage.foldername(name))[1] = auth.uid()::text
```

**SELECT policy:**
```sql
(storage.foldername(name))[1] = auth.uid()::text
```

**UPDATE policy:**
```sql
(storage.foldername(name))[1] = auth.uid()::text
```

**DELETE policy:**
```sql
(storage.foldername(name))[1] = auth.uid()::text
```

---

## STEP 6 — Get Your API Keys

1. Go to **Settings → API** in Supabase
2. Copy:
   - **Project URL** → e.g. `https://abcdefghij.supabase.co`
   - **anon / public key** → long JWT string

---

## STEP 7 — Configure Environment Variables Locally

```bash
# In the hanasaku project root:
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR-ANON-KEY-HERE
```

---

## STEP 8 — Install Dependencies & Run Locally

```bash
cd hanasaku
npm install
npm run dev
```

Open http://localhost:5173 — you should see the Hanasaku login screen! 🌸

---

## STEP 9 — Deploy to Vercel

### Option A — GitHub (Recommended)

1. Push your project to a GitHub repository:
```bash
git init
git add .
git commit -m "🌸 Initial Hanasaku deploy"
git remote add origin https://github.com/YOUR_USERNAME/hanasaku.git
git push -u origin main
```

2. Go to https://vercel.com → **New Project**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. **Add Environment Variables** (click "Environment Variables"):
   - `VITE_SUPABASE_URL` → your Supabase URL
   - `VITE_SUPABASE_ANON_KEY` → your anon key
6. Click **Deploy** 🚀

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
# Follow prompts, add env vars when asked
```

---

## STEP 10 — Configure Supabase Auth Redirect URLs

After deploy, copy your Vercel URL (e.g. `https://hanasaku.vercel.app`):

1. In Supabase → **Authentication → URL Configuration**
2. **Site URL**: `https://hanasaku.vercel.app` (or your custom domain)
3. **Redirect URLs** — add all of these:
   ```
   https://hanasaku.vercel.app/**
   http://localhost:5173/**
   ```
4. Click **Save**

---

## STEP 11 — Set Up Custom Domain (Optional)

1. In Vercel → your project → **Settings → Domains**
2. Add your domain (e.g. `hanasaku.app`)
3. Follow DNS configuration instructions
4. Back in Supabase → **Authentication → URL Configuration** → update Site URL to `https://hanasaku.app`

---

## STEP 12 — Test Core Flows on Live Deployment

### ✅ Auth Flow
- [ ] Sign up as Primary Account
- [ ] Sign up as Partner Account
- [ ] Login/logout works
- [ ] Profile setup completes and redirects to history wizard

### ✅ Cycle Tracking
- [ ] Daily log saves (flow, mood, symptoms, notes)
- [ ] Calendar shows period/fertile markers correctly
- [ ] History entry adds cycles

### ✅ Partner Request Flow
1. Login as Primary user → Settings → Partner Access
2. Enter Partner account email → Send Request
3. Open Partner account in another browser/incognito
4. Partner Home shows request instantly (Realtime!) without refresh
5. Accept request → Partner Dashboard shows cycle phase
6. Primary user → Settings → Revoke access → Partner loses view

### ✅ Medication Reminders
1. Add a medication with a reminder time
2. Allow browser notifications when prompted
3. At the reminder time, notification should appear
4. Mark medication as taken

### ✅ Import/Export
1. Download CSV template → fill in test data → import
2. Import a sample Clue JSON (find test data at Clue's GitHub)
3. Export as CSV ZIP → verify all files present + README.txt
4. Export as PDF → verify cover page, tables, disclaimer footer

### ✅ Themes
- [ ] Sakura Pink theme applies correctly
- [ ] Cyber Grape theme switches all colors
- [ ] Matrix Green theme switches all colors
- [ ] Theme persists after page reload

### ✅ Languages
- [ ] Switch to Hindi — UI translates
- [ ] Switch to Japanese — fonts render correctly
- [ ] `<html lang>` attribute updates in browser

### ✅ Fertility Toggle
- [ ] Turn OFF fertility tracking
- [ ] ✿ and ★ disappear from calendar
- [ ] BBT/CM fields hide in Daily Log
- [ ] Turn ON → everything reappears instantly

---

## STEP 13 — Supabase Production Checklist

Go to **Supabase → Settings → General**:
- [ ] **PITR (Point in Time Recovery)** — enable if on Pro plan
- [ ] **Database password** — store securely

Go to **Authentication → Settings**:
- [ ] Enable email confirmation: **ON** for production
- [ ] Rate limiting: enabled by default ✅

Go to **API → Settings**:
- [ ] Review your JWT expiry (default: 3600s = 1 hour — fine for most use cases)

---

## FOLDER STRUCTURE REFERENCE

```
hanasaku/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   └── common/
│   │       ├── AppLayout.jsx        ← Two-column layout wrapper
│   │       ├── CornerStars.jsx      ← Spinning corner decorations
│   │       ├── LoadingScreen.jsx    ← Full-screen loading state
│   │       ├── MobileNav.jsx        ← Bottom tab bar (mobile)
│   │       ├── PetalParticles.jsx   ← Floating sakura petals
│   │       ├── SectionBox.jsx       ← Y2K bordered box component
│   │       ├── Sidebar.jsx          ← MySpace-style left column
│   │       ├── Skeleton.jsx         ← Loading skeletons
│   │       └── TopNav.jsx           ← Portal-style tab nav
│   ├── context/
│   │   ├── AuthContext.jsx          ← Auth + profile + fertility state
│   │   └── ThemeContext.jsx         ← Y2K theme switching
│   ├── hooks/
│   │   ├── useFertilityEnabled.js   ← Fertility tracking hook
│   │   └── useNotifications.js      ← Web Notifications API
│   ├── locales/
│   │   ├── en/translation.json      ← English (complete)
│   │   ├── hi/translation.json      ← Hindi
│   │   ├── mr/translation.json      ← Marathi
│   │   ├── ta/translation.json      ← Tamil
│   │   ├── te/translation.json      ← Telugu
│   │   ├── bn/translation.json      ← Bengali
│   │   ├── kn/translation.json      ← Kannada
│   │   ├── es/translation.json      ← Spanish
│   │   └── ja/translation.json      ← Japanese
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx           ← Account type selection
│   │   ├── ProfileSetupPage.jsx     ← 3-step onboarding
│   │   ├── DashboardPage.jsx        ← Main Y2K dashboard
│   │   ├── CalendarPage.jsx         ← Diary-style cycle calendar
│   │   ├── DailyLogPage.jsx         ← Log flow, mood, symptoms
│   │   ├── InsightsPage.jsx         ← Charts + analytics
│   │   ├── MedicationsPage.jsx      ← Medication manager
│   │   ├── HistoryPage.jsx          ← History + Quick Wizard
│   │   ├── SettingsPage.jsx         ← Full settings page
│   │   ├── PartnerHomePage.jsx      ← Partner account home + requests
│   │   ├── PartnerDashPage.jsx      ← Partner view of cycle data
│   │   ├── ImportPage.jsx           ← Import from Clue/Flo/Apple/CSV
│   │   ├── ExportPage.jsx           ← Export CSV ZIP + PDF report
│   │   ├── EducationPage.jsx        ← Public learn hub
│   │   ├── WellnessPage.jsx         ← Public wellness tips
│   │   └── NotFoundPage.jsx         ← 404
│   ├── styles/
│   │   └── global.css               ← Y2K themes, animations, cursor
│   ├── utils/
│   │   ├── cycleCalc.js             ← Cycle prediction logic
│   │   ├── i18n.js                  ← i18next setup
│   │   └── supabase.js              ← Supabase client
│   ├── App.jsx                      ← Router + auth guards
│   └── main.jsx                     ← App entry point
├── supabase/
│   ├── schema.sql                   ← All tables + RLS policies
│   └── rpc_partner_lookup.sql       ← Partner email lookup function
├── .env.example
├── .gitignore
├── index.html                       ← SEO meta tags + structured data
├── package.json
├── tailwind.config.js
├── vercel.json                      ← Security headers + SPA rewrites
└── vite.config.js
```

---

## TROUBLESHOOTING

**"Missing Supabase environment variables"**
→ Ensure `.env` exists with both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

**Partner request not appearing in real-time**
→ Verify `partner_access` is in Supabase Realtime publication (Step 4)

**Avatar upload fails**
→ Verify `avatars` storage bucket exists and policies are set (Step 5)

**Partner email lookup returns null**
→ Ensure `rpc_partner_lookup.sql` was run in SQL Editor (Step 2)

**Blank page on Vercel**
→ Check build output in Vercel dashboard. Ensure env vars are set in Vercel project settings.

**Fonts not loading**
→ Check preconnect links in `index.html` and Google Fonts URLs in `global.css`

---

🌸 **Hanasaku is now live! Enjoy tracking your bloom.** 🌸
