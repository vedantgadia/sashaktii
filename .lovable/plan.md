

## Plan: Update Favicon to Combined Logo

### Change
Update `index.html` to use `src/assets/logo-combined.png` as the favicon. Copy the asset to `public/` first so it's served at the root path.

### Steps
1. Copy `src/assets/logo-combined.png` to `public/favicon.png`
2. Update `index.html` to reference `/favicon.png` with `<link rel="icon" href="/favicon.png" type="image/png">`

