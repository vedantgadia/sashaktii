

## Update Toolkit Email Templates

### Problem
The current toolkit email flow sends a generic placeholder email to the user and notifies `sashaktii9@gmail.com`. Need to:
1. Change admin recipient to `hello@sashaktii.com`
2. Rewrite admin email to clearly state a new toolkit interest was recorded
3. Rewrite user email with warm tone, Calendly link, and toolkit context

### Changes

**File: `supabase/functions/send-email/index.ts`** (lines 184-210 approx)

Replace the two toolkit email templates:

**Admin email** (to `hello@sashaktii.com`):
- Subject: `New Toolkit Interest: {name}`
- Body: Notify that a new interest has been recorded for the Inner Calm Fertility Toolkit, with name, email, and phone details

**User email** (to submitter):
- Subject: `Thank you for your interest in the Inner Calm Fertility Toolkit, {name} 💛`
- Body:
  - Warm greeting using first name
  - Acknowledge their interest in the toolkit
  - Mention the toolkit is being crafted and they'll be first to know
  - Include Calendly link: `https://calendly.com/sashaktii9/30min`
  - Supportive closing from Team SaShaktii

Also update the `adminEmail` constant from `sashaktii9@gmail.com` to `hello@sashaktii.com` (or add a toolkit-specific recipient).

**Note**: The edge function will need redeployment after the code change (automatic).

