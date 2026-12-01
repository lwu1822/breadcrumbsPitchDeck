# Breadcrumbs · Pitch Deck

Interactive 16:9 pitch deck for **Breadcrumbs** (UCLA ENGR 170, Team 6). Built with React and Vite, ready to deploy on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project**, then import the repo.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`). Click **Deploy**.

Or from the terminal: `npx vercel`.

## Editing content (whole team)

**All text, names, links and image paths live in `src/content/slides.js`.** You don't need to touch any JSX.

| To change… | Edit |
|---|---|
| Any slide text | `src/content/slides.js` |
| Figma prototype link | `meta.prototypeUrl` in `slides.js` |
| Team roles / headshots | slide `team` → `members[]` |
| Interviewee photos & approved quotes | slide `insights` → `interviewees[]` |
| Prototype vs proposed features | slide `magic` → `status` |
| Competitor matrix cells | slide `landscape` → `rows[].cells` |
| Figma screenshots | slide `experience` → `screens[]` |
| Colors (match Figma) | `:root` at top of `src/styles.css` |

**Images:** put files in `public/images/` and reference them as `"/images/filename.jpg"`. Any empty `src` shows a labelled placeholder.

**Before presenting, replace:**
- [ ] Team roles and headshots, coach names
- [ ] Interviewee photos; add quotes only if they're verified and approved
- [ ] Every `"verify"` (?) cell in the competitor matrix, checked against each product's own docs
- [ ] Capability statuses on "The Underlying Magic", to match the prototype
- [ ] `prototypeUrl` and the three Figma screen exports (393 × 852)
- [ ] Palette hex values from Figma

## Presenting

| Key | Action |
|---|---|
| → / Space / Enter / PageDown | Next |
| ← / Backspace / PageUp | Previous |
| Home / End | First / last slide |
| 1 to 9 | Jump to slide |
| F | Fullscreen |
| N | Speaker notes |

Swiping works on touch devices. Each slide has its own URL (`/#/6`), and slide 6 has clickable directions that move the trail.

## Structure

```
src/
  content/slides.js     ← all content (edit this)
  slides/layouts.jsx    ← one component per slide layout
  components/           ← Trail motif, Phone, IndoorMap, Placeholder, Icon
  App.jsx               ← deck shell: scaling, keys, fullscreen, progress
  styles.css            ← theme tokens + styles
```
