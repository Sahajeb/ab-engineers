# AB Engineers

Marketing site for AB Engineers — a construction and interior fit-out
contracting firm. Built with React + Vite.

## Local development

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploy to Vercel

**Option A — GitHub (recommended)**
1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite — framework preset, build command
   (`npm run build`) and output directory (`dist`) are already set via
   `vercel.json`. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm install -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

## Editing content

- **Text & copy** — inside each component in `src/components/`.
- **Projects & photos** — `src/data/projects.js`. Add a new image to
  `src/assets/images/projectImages/`, import it at the top of the file,
  then add/edit an entry in the `projects` array.
- **Contact numbers / WhatsApp** — `src/components/Contact.jsx`,
  `src/components/Footer.jsx`, and `src/components/WhatsappButton.jsx`.
- **Colors & fonts** — the design tokens at the top of `src/index.css`
  (`:root { ... }`).
