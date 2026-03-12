

## Update Inclusive Language from "women and couple" to "women, men and couples"

### Summary
Replace all occurrences of "women and couple" with the more inclusive "women, men and couples" across the website's copy.

### Files to Modify

1. **index.html** (meta descriptions - 2 occurrences)
   - Line 7: `<meta name="description">`
   - Line 23: `<meta property="og:description">`
   - Line 24: `<meta name="twitter:description">`

2. **src/pages/WorkWithMe.tsx** (1 occurrence)
   - Line 45: Gold Membership "who" description

3. **src/pages/Webinar.tsx** (1 occurrence)
   - Line 67: Webinar subtitle paragraph

4. **src/pages/Partnership.tsx** (1 occurrence)
   - Line 61: Custom Collaboration description

### Technical Approach
Simple string replacements in each file - changing:
- `"women and couples"` → `"women, men and couples"`
- `"women and couple"` → `"women, men and couples"`

No structural changes, no component modifications, purely copy updates.

### Testing
Verify the text appears correctly on:
- Homepage (view page source for meta tags)
- /work-with-me page (Gold Membership card)
- /webinar page (subtitle)
- /partnership page (Custom Collaboration card)

