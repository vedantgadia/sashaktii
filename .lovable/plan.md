

## Update Contact Form Emails & Calendly Links

### Summary
The contact form already sends both admin and user emails. The changes needed are:
1. **Update admin email wording** — make it say "New Enquiry Recorded" instead of "New Contact Submission"
2. **Update Calendly links** — change `sashaktii9` to `sashaktii` in all email templates

### Changes

**File: `supabase/functions/send-email/index.ts`**

1. **Contact admin email (lines 135-144)**: Update subject to `New Enquiry Recorded: {inquiry_type} from {name}` and heading to `New Enquiry Recorded on SaShaktii`

2. **Contact user email (line 156)**: Update Calendly link from `https://calendly.com/sashaktii9/30min` to `https://calendly.com/sashaktii/30min`

3. **Toolkit user email (line 206)**: Update Calendly link from `https://calendly.com/sashaktii9/30min` to `https://calendly.com/sashaktii/30min`

All three are simple text replacements in the same file. The edge function will auto-redeploy.

