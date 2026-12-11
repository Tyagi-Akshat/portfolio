# Akshat Tyagi — portfolio (React)

My personal portfolio, built with **React 19**, **Vite** and **Motion** (formerly Framer Motion).

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Edit the content

Everything on the page comes from **`src/data.js`**: profile, stats, experience, projects, skills and links. Change it there and the page updates; no component code needs touching.

Colours and fonts are CSS variables at the top of **`src/index.css`**.

## Animations

| Where | What happens |
|---|---|
| Top of page | Scroll progress bar |
| Nav | Pill slides to the section you're reading; bar turns frosted after the hero |
| Hero | Name rises in letter by letter, rotating "building …" line, pointer-following light |
| RAG diagram | A request packet travels node to node, each step lights up with a live log line; Replay button |
| Stats | Numbers count up when they come into view |
| Experience | Orange timeline rail fills as you scroll, dots pop in |
| Projects | Cards rise in, glow follows the cursor, "How I built it" expands smoothly |
| Skills | Filter by group; chips reflow with spring animation |
| Contact | Links stagger in, "Copy email" shows a toast |

All motion respects the visitor's *reduce motion* setting.

## Deploy

**GitHub Pages (automatic):**
1. Create a repo (for a root URL, name it `Tyagi-Akshat.github.io`) and push this folder to `main`.
2. In the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.

**Vercel / Netlify:** import the repo. Build command `npm run build`, output folder `dist`.

**Manual:** `npm run build`, then upload the `dist` folder anywhere.

## Project structure

```
src/
  data.js              ← all content
  index.css            ← colours, type, layout
  App.jsx              ← page order + progress bar
  components/
    Nav.jsx  Hero.jsx  Pipeline.jsx  Stats.jsx
    Experience.jsx  Projects.jsx  Skills.jsx  Contact.jsx  Reveal.jsx
```
