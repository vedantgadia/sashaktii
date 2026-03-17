## Issues Found

### Bug 1: Contact form not saving phone number to database

**File:** `src/pages/Contact.tsx`, line 29

The `form` state object only contains `{ name, email, inquiry_type, message }`. The phone number is computed as `fullPhone` but never included in the database insert. It is only passed to the email function.

**Fix:** Add `phone: fullPhone` to the `.insert()` call:

```ts
const { error } = await supabase.from("contact_submissions").insert({ ...form, phone: fullPhone });
```

### Bug 2: `compatibility_check_submissions` uses `as any` cast

**File:** `src/pages/CompatibilityCheck.tsx`, line 102

The table is cast with `as any` because the types file hasn't been regenerated. This is a minor type safety issue but functionally works.

---

## Plan

1. **Fix Contact.tsx** -- include `phone: fullPhone` in the database insert call
  &nbsp;

All changes are small, single-line fixes.