# RationKural Upgrade Plan

This is a large scope request. To keep it deliverable and demo-ready, I'll implement in prioritized phases. The existing call simulation, login, entitlements, shop status, and complaint features remain untouched.

## Phase 1: Branding + UI Overhaul

### Theme Update

- Update `index.css` CSS variables to use deep green (#0f4c2a) as primary and gold (#f4a023) as accent
- Keep existing Tailwind structure, just swap color values

### Logo SVG Component

- Create `src/components/RationKuralLogo.tsx` — inline SVG hexagon with rice stalk + sound waves
- Use on Login page and Navbar

### Bottom Navigation Bar

- Create `src/components/BottomNav.tsx` with 4 tabs: Dashboard, Shop, Complaint, Alerts
- Add to all authenticated pages, replace current nav buttons on dashboard

### Navbar Update

- Update `src/components/Navbar.tsx` to show "RationKural" branding with logo

### Login Page Polish

- Add logo, tagline "உங்கள் குரல் · உங்கள் உரிமை", better spacing

## Phase 2: Voice Complaint (Feature 1)

### Speech-to-Text Recording

- Create `src/components/VoiceComplaintRecorder.tsx`
- Web Speech API with `lang: "ta-IN"` / `"en-IN"`
- Animated microphone button with pulse ring
- Live transcription display

### Formal Letter Generation

- Template-based letter addressed to District Food Officer
- Generate grievance ID: `RS-[Year]-[Month]-[4 random digits]`
- Preview card with Tamil + English versions

### PDF Download + WhatsApp Share

- Use browser `window.print()` for PDF (no extra dependency)
- WhatsApp: `window.open(https://wa.me/?text=...)`

### Complaint Page Update

- Add voice complaint tab alongside existing manual complaint
- Update `src/pages/Complaint.tsx` with tabbed interface

### Database Migration

- Add columns to `complaints` table: `grievance_id`, `status` (default 'submitted'), `formal_letter`

## Phase 3: Shop Accountability Scorecard (Feature 5)

### New Tables (migration)

- `community_reports`: id, shop_id, user_id, stock_available, queue_minutes, reported_at
- `shop_scores`: id, shop_id, month, stock_reliability, avg_queue_time, shortfall_rate, grade, report_count

### Scorecard Page

- Create `src/pages/ShopScorecard.tsx`
- Card with 4 metrics + progress bars + color-coded grade badge
- Mock data for demo (seed shop_scores)

### Community Report Form

- Add quick report form on ShopStatus page: stock available toggle + queue time input
- Insert into `community_reports`

### Share as Image

- Use `html2canvas` to capture scorecard card
- Share via `navigator.share()` or WhatsApp fallback

## Phase 4: Smart Notifications (Feature 6)

### New Tables (migration)

- `notifications`: id, user_id, type, message_ta, message_en, is_read, created_at, action_url
- `user_preferences`: id, user_id, whatsapp_alerts, call_alerts, reminder_days_before_month_end, language

### Notifications Page

- Create `src/pages/Alerts.tsx`
- Bell icon in navbar with unread count badge
- Color-coded notification cards (yellow/green/red/blue)
- Seed demo notifications for hackathon

### Preferences Section

- Toggle switches for each notification type
- "Remind me X days before month end" slider

## Phase 5: WhatsApp Digest (Feature 4) — Demo Mode

### Digest Preview UI

- Add section in Alerts page showing digest message preview
- "Send Now" demo button (shows toast confirming "sent")
- No actual Twilio integration — pure UI simulation for hackathon

### Settings Toggle

- WhatsApp alert toggle in user_preferences

## Route Updates

Update `src/App.tsx`:

- `/scorecard` → ShopScorecard
- `/alerts` → Alerts

## Files to Create

- `src/components/RationKuralLogo.tsx`
- `src/components/BottomNav.tsx`
- `src/components/VoiceComplaintRecorder.tsx`
- `src/components/FormalLetterPreview.tsx`
- `src/components/ShopScorecardCard.tsx`
- `src/components/NotificationBell.tsx`
- `src/pages/Alerts.tsx`
- `src/pages/ShopScorecard.tsx`

## Files to Modify

- `src/index.css` — new color theme
- `src/App.tsx` — new routes
- `src/pages/Login.tsx` — branding
- `src/pages/Dashboard.tsx` — remove action buttons (moved to bottom nav)
- `src/pages/Complaint.tsx` — add voice complaint tab
- `src/pages/ShopStatus.tsx` — add community report form
- `src/components/Navbar.tsx` — logo + notification bell

## Database Migrations

1. Add `grievance_id`, `status`, `formal_letter` columns to `complaints`
2. Create `community_reports` table with public insert/select RLS
3. Create `shop_scores` table with public select RLS
4. Create `notifications` table with public insert/select/update RLS
5. Create `user_preferences` table with public insert/select/update RLS
6. Seed demo data: sample notifications, sample shop_scores  
  
make the color theme apt for this project  it should look professional and catchy