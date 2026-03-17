

## Plan: Typography and Design Consistency Audit

After reviewing all pages, here are the inconsistencies found compared to the updated standards (About page and recently updated Emotional Mapping Call page).

### Consistent Standard
- **Section headings**: `text-3xl md:text-4xl`
- **Body/list text**: `text-base` (not `text-sm`)
- **Icons in lists**: `h-5 w-5` (not `h-4 w-4`)
- **Card sub-headings**: `text-2xl`
- **Hero italic accent**: `text-secondary` (pink)

### Pages Requiring Updates

#### 1. Contact.tsx
- Hero accent "You're Ready": `text-primary` → `text-secondary` (pink)
- Sidebar card text: `text-sm` → `text-base`

#### 2. Webinar.tsx
- "What You'll Learn" heading: `text-2xl md:text-3xl` → `text-3xl md:text-4xl`
- "This Webinar Is For You If" heading: `text-2xl md:text-3xl` → `text-3xl md:text-4xl`
- Check/Heart icons: `h-4 w-4` → `h-5 w-5`
- List item text: `text-sm` → `text-base`

#### 3. Framework.tsx
- Phase body text ("You're feeling"): `text-sm` → `text-base`
- Pillar list items: `text-sm` → `text-base`
- Before/After card headings: `text-xl` → `text-2xl`
- Before/After list text: `text-sm` → `text-base`

#### 4. WorkWithMe.tsx
- "Which Path" heading: `text-2xl md:text-3xl` → `text-3xl md:text-4xl`
- Hero accent "Meets You Where You Are": `text-primary` → `text-secondary` (pink)
- Path card descriptions: `text-sm` → `text-base`
- Offer card name: `text-xl` → `text-2xl`
- Offer card description/features: `text-sm` → `text-base`
- Check icons: `h-4 w-4` → `h-5 w-5`

#### 5. Partnership.tsx
- Section headings ("Why Emotional Support Matters", "Partnership Formats"): `text-2xl md:text-3xl` → `text-3xl md:text-4xl`
- Card title text: `text-lg` → `text-xl`
- Card description text: `text-sm` → `text-base`

#### 6. FAQ.tsx
- CTA heading "Still Have Questions?": `text-2xl md:text-3xl` → `text-3xl md:text-4xl`

#### 7. Testimonials.tsx
- Before/after state text: `text-sm` → `text-base`

### Pages Already Consistent (No Changes)
- **About.tsx** — gold standard, already correct
- **Community.tsx** — already uses appropriate sizes
- **Index.tsx** — recently updated
- **FreeResources.tsx** — already consistent
- **CompatibilityCheck.tsx** — quiz format, compact text is intentional

### Files Modified
`Contact.tsx`, `Webinar.tsx`, `Framework.tsx`, `WorkWithMe.tsx`, `Partnership.tsx`, `FAQ.tsx`, `Testimonials.tsx`

