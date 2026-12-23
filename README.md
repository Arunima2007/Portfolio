# Arunima Mohan — Portfolio Website

A lightweight, editorial portfolio website built with semantic HTML, custom CSS, and vanilla JavaScript using your chosen Coolors palette:

- **Wisteria Blue** `#809BCE`
- **Powder Blue** `#95B8D1`
- **Pearl Aqua** `#B8E0D2`
- **Honeydew** `#D6EADF`
- **Pastel Petal** `#EAC4D5`

Paired with a deep slate-indigo ink (`#1F2A44`) derived from Wisteria Blue for accessible readability.

## Files

- `index.html` — All sections (`Home`, `About`, `Skills`, `Experience`, `Projects`, `Contact`), education ledger, achievements, and project case-study modal.
- `styles.css` — Palette tokens, editorial typography (`Fraunces`, `DM Sans`, `IBM Plex Mono`), responsive layout, subtle scroll reveals, and `@media print` styling.
- `script.js` — Mobile nav toggle, active section highlighting, skill & project filters, experience tab toggle, project `<dialog>` modal, and copy-email action.

## Preview locally

Open `index.html` directly in any browser, or run a local static server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Quick customizations before publishing

1. **Add your exact profile URLs** in `index.html` (marked with `<!-- TODO: ... -->`):
   - GitHub, LinkedIn, and LeetCode profile links (in the hero and footer)
2. **Add your project repository URLs** in both `index.html` and `PROJECT_DETAILS` inside `script.js` for:
   - Flashr
   - Resume Builder with AI Analysis
   - MoodShift
3. **Optional headshot**: If you'd like a portrait inside the hero dossier card, save it to `assets/photo.jpg` and replace the `<svg class="bauhaus-mark">` block inside `.dossier-art` with:
   ```html
   <img src="assets/photo.jpg" alt="Arunima Mohan" class="dossier-photo" />
   ```

## Deploy

Drop this folder onto **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** — no build step required.
