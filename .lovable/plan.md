

## Replace Logo Assets with Updated Files

### Mapping

| Uploaded File | Replaces | Used In |
|---|---|---|
| `Sashakti_logo_color_1-01.png` (pink lotus) | `src/assets/logo-pink-lotus.png` | Not directly imported anywhere currently |
| `Sashakti_logo_color_2-01.png` (green lotus) | `src/assets/logo-green-leaves.png` | Not directly imported anywhere currently |
| `Sashakti_logo_color_main-01.png` (pink+green combined) | `src/assets/logo-combined.png` | Navbar (mobile logo) |
| `Sashakti_logo_main_with_name_and_tagline-01.png` (horizontal full) | `src/assets/logo-full.png` | Navbar (desktop logo), Footer |
| `Sashakti_logo_main_with_name_and_tagline-ver_2-01.png` (vertical/stacked) | New file: `src/assets/logo-full-stacked.png` | Available for future use |

### Changes

**Asset copies** (5 files):
1. Copy `Sashakti_logo_color_1-01.png` → `src/assets/logo-pink-lotus.png`
2. Copy `Sashakti_logo_color_2-01.png` → `src/assets/logo-green-leaves.png`
3. Copy `Sashakti_logo_color_main-01.png` → `src/assets/logo-combined.png`
4. Copy `Sashakti_logo_main_with_name_and_tagline-01.png` → `src/assets/logo-full.png`
5. Copy `Sashakti_logo_main_with_name_and_tagline-ver_2-01.png` → `src/assets/logo-full-stacked.png`

No code changes needed — the imports in Navbar and Footer already reference `logo-full.png` and `logo-combined.png` by filename, so replacing the files in-place will automatically update everywhere.

