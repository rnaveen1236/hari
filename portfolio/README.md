# Hariharasudhan — engineering portfolio

Static site: plain HTML, CSS and JavaScript with three.js (loaded from a CDN). No build step.

## Run locally
    cd portfolio
    python3 -m http.server 8000
Open http://localhost:8000

## Edit content
- `js/data.js` – all text: contact details, LinkedIn URL, skills, experience, project case studies.
- Real photos and CAD renders: put files in `assets/projects/` and list them in a project's `images: []`.
  The first image replaces the 3D thumbnail on the card; all appear in the project's gallery.
- `assets/Hariharasudhan-Resume.pdf` – the file the download buttons serve. Replace it to update.
- `js/models.js` – the procedural 3D models (built from three.js primitives).

## Deploy
Upload the folder to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
