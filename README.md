# VC Digital

אתר בעברית לצילום, וידאו, עיצוב גרפי, בניית אתרים ועזרה דיגיטלית.

A Hebrew RTL portfolio and services website, with a light blue and white palette and a misty binary background.

## Website

https://vcdigital.co.il/

`www.vcdigital.co.il` points to the same site. GitHub Pages uses the custom domain in `CNAME`; preserve this file when updating the website.

## Editing

- `index.html`: page structure and Hebrew text.
- `content-he.js`: contacts, services, and portfolio items.
- `style-light.css`: current light theme and RTL adjustments.
- `style.css`: shared base layout.
- `app.js`: menu, portfolio filters, and dialogs.
- `assets/`: logo, background, and future media.

GitHub Pages serves the `main` branch from the repository root. No build step is required. `.nojekyll` preserves the static files as supplied.

Portfolio placeholders are identified as forthcoming work. YouTube players load only after a visitor opens a video.

## Local preview

Run `python3 -m http.server 8000` in this directory and open `http://localhost:8000`.
