## Compatibility Check Form Update

Rebuild the Compatibility Check to match the brief: 13 questions (was 9), a confidentiality notice, new copy, and routing submissions to Archana's private inbox.

### 1. Database migration (`compatibility_check_submissions`)

Add columns for the new questions; keep existing columns for backward compatibility (legacy rows preserved).

- `journey_duration` text (Q2)
- `age_range` text (Q3)
- `medical_context` text[] (Q4, multi-select max 2)
- `primary_pain_other` text (Q6 "Other" free-text)
- `coping_style_other` text (Q8 "Other" free-text)
- `desired_outcome_other` text (Q10 "Other" free-text)
- `location` text (Q11, optional)
- `referral_source` text (Q12)

Existing `buying_readiness` column stays (no longer collected; defaults will populate it). Existing `open_text` reused for Q13.

### 2. Frontend (`src/pages/CompatibilityCheck.tsx`) — full rewrite of step content

- **Step 0**: Contact details (unchanged — Full Name, Email, Phone with countryCodes).
- **Add confidentiality notice** at top of card on every step (soft cream/sage background, rose border): "Everything you share here goes directly and only to Archana. No team member, no assistant, no third party will ever see your responses. This is a completely private, safe space — share as honestly as you feel comfortable."
- **Add intro line** below notice: *"This isn't a test. There are no right answers. Just you, being honest with yourself."*
- **Replace 9 question steps with 13** using exact brief wording and options:
  - Q1 Journey stage (5 options, updated wording)
  - Q2 Journey duration (6 options) — NEW
  - Q3 Age range (5 options) — NEW
  - Q4 Medical journey (6 checkbox options, max 2) — NEW, multi-select component
  - Q5 Emotional heaviness slider 1–10 (label updated: "manageable" / "completely overwhelmed")
  - Q6 Hardest right now (6 options + Other text)
  - Q7 Support level (4 options, updated wording)
  - Q8 Coping (4 options + Other text)
  - Q9 Open to healing tools (3 options)
  - Q10 Desired outcome (5 options + Other text)
  - Q11 Location — optional open text — NEW
  - Q12 Referral source (8 options) — NEW
  - Q13 Open text large area (existing `openText`), helper text "There are no right words. Whatever comes to mind, write it." — optional
- **Submit button label**: "Send My Answers to Archana →"
- **Final screen** copy update: "Thank you for trusting this space. ♡ Your answers have come directly to Archana — no one else will read them. She will take a few moments to go through what you've shared before your call, so you never have to repeat yourself from the beginning." with CalendlyEmbed labeled "Book My Emotional Mapping Call →"
- Progress bar updates from 10 → 14 steps; validation updated per-step (Q11 and Q13 optional, Q4 requires 1–2 selections).
- Add small `OtherInput` shown when "Other" selected on Q6/Q8/Q10.
- Add `MultiSelect` component for Q4 (checkbox cards, enforces max 2).
- Page intro paragraph (above progress bar) updated to be shorter — the confidentiality notice now does the heavy lifting.

### 3. Edge function (`supabase/functions/send-email/index.ts`)

In the `compatibility` branch:
- Read all new fields from `data` (journey_duration, age_range, medical_context array, the three "_other" texts, location, referral_source).
- Build the responses table with ALL 13 questions in order, using the full question text from the brief (not field labels), so Archana sees what was asked.
- **Send admin email to a new `ARCHANA_PRIVATE_EMAIL` secret** (fall back to `ADMIN_EMAIL` if unset, so nothing breaks before the secret is added).
- Keep the user thank-you email as today.
- Subject line: "New Compatibility Check from {name}".

### 4. New secret

Add `ARCHANA_PRIVATE_EMAIL` via the secrets tool so Archana can paste her private address.

### Out of scope (not in the brief part addressed)

- No changes to other forms, navigation, or the Compatibility Check page's hero copy beyond the small intro paragraph.
- `buying_readiness` slider removed from UI; column kept in DB.
- No removal of the user thank-you email (per your decision).
