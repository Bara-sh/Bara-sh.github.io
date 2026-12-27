# Bara Shurab — Portfolio

Personal portfolio for **Baraa Raed Fathi Shurab**, a Computer Science in the
Labour Market (CAP) student at An-Najah National University in Nablus.

Live site: https://bara-sh.github.io/

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite, usually `http://localhost:5173/`.

## Build

```bash
npm run build
```

## Project structure

```text
.
├── .github/workflows/     # GitHub Pages deployment
├── public/
│   ├── documents/         # Downloadable CV
│   └── images/            # Portrait and public images
├── src/
│   ├── components/        # Header, Hero, Work, Profile, Contact, Footer
│   ├── data/              # Profile information and links
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── index.html
└── vite.config.ts
```

## Deployment

Pushing to `main` runs the GitHub Actions workflow in
`.github/workflows/deploy.yml`, builds the Vite app, and publishes `dist` to
GitHub Pages.
