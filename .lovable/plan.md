

## Plan: Increase Font Sizes and Ensure Design Consistency on Emotional Mapping Call Page

### Issues Found

Comparing the Emotional Mapping Call page with the About and Index pages:

1. **Body text too small**: Uses `text-sm` (14px) throughout list items and descriptions. Other pages use `text-base` (16px).
2. **Section headings undersized**: "What Happens on the Call" is `text-2xl md:text-3xl`. Other pages use `text-3xl md:text-4xl` for section headings.
3. **Card headings undersized**: `text-xl` vs `text-2xl` on other pages.
4. **Hero subtitle italic line**: `text-sm` should be `text-base`.
5. **Check/list icons too small**: `h-4 w-4` while content would benefit from `h-5 w-5`.
6. **"Call" span color**: Uses `text-primary` (green). For consistency with other pages' accent pattern (e.g., About page uses pink `text-secondary` for italic spans in headings like "It Is Emotional"), consider switching to `text-secondary` (pink).

### Changes (single file: `src/pages/EmotionalMappingCall.tsx`)

| Element | Current | Updated |
|---|---|---|
| Hero subtitle | `text-sm italic text-primary/80` | `text-base italic text-primary/80` |
| Hero description | `text-lg` | `text-lg md:text-xl` |
| "What Happens" heading | `text-2xl md:text-3xl` | `text-3xl md:text-4xl` |
| Checklist item text | `text-sm` | `text-base` |
| Check icons | `h-4 w-4` | `h-5 w-5` |
| Card headings ("For You If…") | `text-xl` | `text-2xl` |
| Card list item text | `text-sm` | `text-base` |
| Heart/X icons in cards | `h-4 w-4` | `h-5 w-5` |
| Final CTA heading | `text-3xl md:text-4xl` | already fine |
| Final CTA body | `text-lg` | already fine |
| Hero "Call" span | `text-primary` | `text-secondary` (pink, matching site pattern) |

