

## Add Dedicated Email Templates for Compatibility Check

### Problem
Currently the Compatibility Check form uses `type: "contact"` when invoking the email function, so it gets generic contact form emails. We need:
1. **User email**: A warm "thank you for completing the Compatibility Check" with Calendly link
2. **Admin email**: All form responses formatted clearly so admin can prepare for the meeting

### Changes

**File: `supabase/functions/send-email/index.ts`**

Add a new `type === 'compatibility'` handler (before the `else` block at line 213) that:

- **Admin email** to `hello@sashaktii.com`:
  - Subject: `New Compatibility Check Submission: {name}`
  - Body: "A new Inner Bloom™ Compatibility Check has been submitted" followed by all form responses in a clean formatted list:
    - Journey Stage, Emotional Load (x/10), Primary Pain, Support Level, Coping Style, Healing Readiness, Desired Outcome, Buying Readiness (x/10), Open Text
  - Contact details: name, email, phone
  - Note: "Use these insights to prepare for the meeting"

- **User email** to submitter:
  - Subject: `Thank you for completing the Inner Bloom™ Compatibility Check, {name} 🤍`
  - Body: Warm thank you, acknowledge their courage, mention responses are being reviewed, include Calendly link (`https://calendly.com/sashaktii/30min`), supportive closing from Team SaShaktii

**File: `src/pages/CompatibilityCheck.tsx`**

Update `handleSubmit` (lines 151-162) to use `type: "compatibility"` instead of `type: "contact"`, and pass the structured form data fields individually (not as a flattened message string) so the edge function can format them properly.

