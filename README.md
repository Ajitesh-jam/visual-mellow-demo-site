# VisualMellow — demo site

A one-page showcase of VisualMellow: the full workflow, scored samples next to their originals, the editing features, and every timeline tool in one line. Plain HTML/CSS/JS — no build step, no dependencies. Host it on GitHub Pages (or anywhere static).

```
index.html        page shell (header, footer, backdrop)
config.js         ← EVERYTHING you edit: links, text, lists
assets/app.js     renders the page from config.js
assets/style.css  "one night on set" theme (same tokens as the app), auto light/dark
assets/favicon.svg, assets/og-image.png
.nojekyll         tells GitHub Pages to serve files as-is
```

## Edit content

Open **`config.js`**. Save and reload — that's it.

- **Videos** — every `video`, `original`, `generated` field takes:
  - a Google Drive share link `https://drive.google.com/file/d/<ID>/view?usp=sharing` — set the file's sharing to **Anyone with the link → Viewer**, or it shows "access denied";
  - a YouTube link (`watch?v=`, `youtu.be/`, `shorts/`, `embed/` all work);
  - or a local file path such as `"videos/my-clip.mp4"` (put the file in a `videos/` folder here; keep it small — GitHub rejects files over 100 MB).
- **Add a sample** — copy an object in `samples.items`:
  ```js
  { tag: "Commercial", title: "Nike ad", line: "One short line.",
    generated: "https://drive.google.com/file/d/…/view?usp=sharing",
    original:  "https://www.youtube.com/watch?v=…" },   // optional → side-by-side
  ```
- **Add a feature reel** — copy an object in `features.items` (`video` for one clip, or `original` + `generated` for a before/after). `whenYouThink` is the italic "When you think …" line — write it in the editor's own words.
- **Tools / why cards** — `tools.items` and `why.items`; `icon` is one of: `layers, clock, ear, wave, wand, branch, move, scissors, lock, refresh, sliders, sparkles, target, brain, download`.
- **Buttons** — `site.appUrl` is where "Try it" goes; set `site.contactUrl` to show a second button.
- Headings are `lead` + `em`; the `em` half gets the gradient serif accent.

## Preview locally

Double-click `index.html`, or serve the folder (better for embeds):

```bash
cd visualmellow-demo-site
python3 -m http.server 8000      # http://localhost:8000
```

## Deploy on GitHub Pages

1. Create a new GitHub repository (e.g. `visualmellow-demo`) and push this folder's contents to its root:
   ```bash
   cd visualmellow-demo-site
   git init && git add . && git commit -m "VisualMellow demo site"
   git branch -M main
   git remote add origin https://github.com/<you>/visualmellow-demo.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
3. After a minute the site is live at `https://<you>.github.io/visualmellow-demo/`. Every push to `main` redeploys.

Custom domain: add it under **Settings → Pages → Custom domain** (GitHub creates a `CNAME` file) and point a DNS `CNAME` record to `<you>.github.io`.

## Notes

- Drive and YouTube players are embedded with `loading="lazy"`, so only the videos near the screen load.
- Respects `prefers-reduced-motion` (no reveal animation or twinkling) and `prefers-color-scheme` (light theme).
- The in-app version of this page lives at `/demo` in the VisualMellow repo (`src/config/demo.ts`); the two configs are independent.
