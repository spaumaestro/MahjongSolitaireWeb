# 🀄 Mahjong Solitaire — Safari / iOS Web App

A classic tile-matching Mahjong Solitaire game that runs in Safari on iPhone and iPad.

## Features

- **Infinite levels** — boards keep growing from 24 tiles up to **532 tiles across 7 stacked layers** (around level 20), then levels continue forever with fresh random arrangements at maximum size. Every board is **guaranteed solvable** (generated in reverse so a winning path always exists), and a fast incremental generator means even the biggest boards load instantly. Tip: rotate to landscape for the huge late-game boards.
- **Buffer tray mechanic** — tap a free stone and it's carried to a 5-slot tray at the bottom. If the tray already holds a matching stone, the two **merge** and leave the game. Fill all 5 slots and it's **game over** — but you can undo, shuffle, or restart to keep playing.
- **Real stacking** — upper layers are staggered half a tile so they genuinely overlap the ones below; any stone with something on top (or wedged on both sides) is locked and shakes when tapped. Deep 3D extrusion makes the stacks pop.
- **A new look every level** — 10 themes (Jade Garden, Sunset Dunes, Deep Ocean, Sakura, Midnight Neon, Golden Temple, Arctic Frost, Tropical Fruit, Lava Rock, Lavender Fields) that cycle as you advance, each with its own background, tile style and emoji set.
- **App-like feel** — no text selection, no long-press copy menu, no double-tap zoom, no rubber-banding, safe-area aware for the notch/home bar, subtle sound effects.
- **Remembers everything** — current level, unlocked levels, sound setting and the board you're mid-way through are saved in `localStorage`, so closing and reopening Safari resumes exactly where you left off.
- **Fully responsive** — the board scales to any screen size, portrait or landscape, phone or tablet.
- **Extras** — hints 💡, shuffle 🔀 (stays solvable), undo ↩, dead-end detection, level select menu.

## Play locally

Just open `index.html` in Safari, or serve the folder:

```
python -m http.server 8000
```

then visit `http://localhost:8000`.

## Install on your iPhone/iPad home screen (recommended)

1. Open the site in Safari.
2. Tap the **Share** button → **Add to Home Screen**.
3. Launch it from the home screen icon — it runs full-screen in its own window, like a real app (no browser chrome, no address bar).

The included `manifest.json` + icons make this work smoothly on iOS.

## Host it free on GitHub Pages

1. Create a free account at [github.com](https://github.com) and make a new repository, e.g. `mahjong`.
2. Upload **all the files in this folder** (drag & drop works in the GitHub web UI).
3. In the repo: **Settings → Pages**.
4. Under *Build and deployment* → *Source*, choose **Deploy from a branch**, pick `main` and the `/ (root)` folder, then **Save**.
5. Wait ~1 minute — your game is live at `https://<your-username>.github.io/mahjong/`.

> Tip: if you rename the repo, use that name as the folder, or add an empty file named `.nojekyll` to avoid any build interference.

Alternatives that also work with zero setup: drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop) or use Cloudflare Pages.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page + app meta tags for iOS |
| `style.css` | All styling, responsive board, tile 3D look |
| `app.js` | Game logic, solvable generation, themes, persistence |
| `manifest.json` | PWA manifest for home-screen install |
| `icon-*.png` | App icons |

No dependencies, no build step, no tracking — just static files.
