# 21-day purification

Phone tracker for the Standard Process 21-day Purification Program, locked to **SP Complete Dairy Free + Gastro-Fiber**. Days 11–21 rotate canned tuna and grass-fed beef.

This is a food-and-supplement tracker, not medical advice. Follow your practitioner if they changed doses.

## Local

```bash
npm install
npm test
npm run dev
```

Open `http://localhost:5281/` — not 5173. Port 5173 is Helio PWA on this machine, and the browser will keep treating that origin as Helio.

## Publish to GitHub Pages

1. Create an empty GitHub repo named `sp-21-day`.
2. From this folder:

```bash
git init -b main
git add .
git commit -m "Add 21-day purification PWA"
git remote add origin https://github.com/YOUR_USER/sp-21-day.git
git push -u origin main
```

3. Repo **Settings → Pages → Source: GitHub Actions**.
4. After the workflow finishes, the app is at `https://YOUR_USER.github.io/sp-21-day/`.

The production build uses `base: /sp-21-day/`. If you host at the domain root instead, change `base` in `vite.config.ts` to `/`.

## Install on iPhone

1. Open the Pages URL in **Safari** (not Chrome).
2. Share → **Add to Home Screen**.
3. Open the **SP 21-Day** icon. It runs full-screen.

Progress stays on that phone. Clearing Safari data for the site resets checkboxes.

## Tests and audit

```bash
npm test
npm run lint
npm audit --omit=dev
```
