

## Plan: Improve Contact Form Email Templates

### Current Issues
- User-facing email is generic and impersonal (doesn't use the person's name)
- Contains em dashes (violates brand tone guidelines)
- Admin email is plain, lacks visual structure
- Both emails feel template-like rather than warm and human

### Changes (single file: `supabase/functions/send-email/index.ts`)

#### Admin Notification Email (lines 132-147)
- Add styled HTML with brand colors (soft green header bar)
- Structure contact details in a clean table format
- Add quick-action links (reply via email, view compatibility check)
- Make the message section visually distinct with a quote-style block

#### User Confirmation Email (lines 149-161)
- Personalize with the user's name: "Hi {name}"
- Replace em dashes with periods/commas per brand guidelines
- Add warmer, emotionally intelligent copy aligned with SaShaktii's tone
- Include a styled CTA button for booking instead of a plain link
- Add a gentle closing that reflects the brand's supportive voice

### Tone Direction
- Warm, supportive, not clinical or salesy
- No em dashes
- Gender-inclusive language
- No promises, just presence and support

