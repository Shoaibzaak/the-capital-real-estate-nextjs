# Deploy — The Capital Real Estate

Push this project to GitHub, then deploy it free on Vercel. No code changes
are needed to deploy. Do **not** run these commands until you are ready —
nothing here creates a repo or pushes anything by itself.

## 1. Push the code to GitHub

From inside the project folder, on your computer:

```bash
cd the-capital-real-estate-nextjs
git init
git add .
git commit -m "Initial commit: The Capital Real Estate Next.js website"
```

Create the repository on GitHub (in your browser):

1. Go to https://github.com/new
2. Repository name: `the-capital-real-estate-nextjs`
3. Description (optional): `The Capital Real Estate — Next.js website for DHA Gujranwala & Dubai property`
4. Choose **Public** or **Private** — either works for Vercel.
5. **Do NOT** tick "Add a README file", "Add .gitignore" or "Choose a license" — the project already has a README and .gitignore, and ticking those creates a conflict.
6. Click **Create repository**.

Then connect your local folder to it and push (replace `YOUR-USERNAME` with
your GitHub username):

```bash
git remote add origin https://github.com/YOUR-USERNAME/the-capital-real-estate-nextjs.git
git branch -M main
git push -u origin main
```

Later changes — edit, then push again:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

Vercel redeploys automatically on every push to `main`.

## 2. Deploy on Vercel (recommended for Next.js)

1. Go to https://vercel.com and sign up / log in with GitHub.
2. Click **Add New… → Project**.
3. Under "Import Git Repository", find **`the-capital-real-estate-nextjs`** and click **Import**.
4. Leave all settings as they are — Vercel auto-detects Next.js:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build` (default)
   - Output Directory: (default, leave blank)
   - No environment variables are needed for this static version.
5. Click **Deploy**. Wait 1–2 minutes.
6. Your site is live at `https://the-capital-real-estate-nextjs.vercel.app`
   (or a similar Vercel URL — you can change it in the project settings).
7. Optional: in Vercel → Settings → Domains, add your own domain
   (e.g. `thecapitalrealestate.pk`) and follow Vercel's DNS instructions.

## 3. Alternative: GitHub Actions static export (optional)

Only use this if you want the site hosted as plain static files (e.g. on
GitHub Pages) instead of Vercel. It is **not** needed for the Vercel route
above, and a static export loses Next.js server features.

1. In `next.config.mjs`, add `output: "export"` inside the config object:
   ```js
   const nextConfig = {
     output: "export",
     images: { unoptimized: true, remotePatterns: [/* … */] },
   };
   ```
2. Create `.github/workflows/deploy.yml` in the repo:
   ```yaml
   name: Deploy static site
   on:
     push:
       branches: [main]
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
             cache: npm
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: out
     deploy:
       needs: build
       permissions:
         pages: write
         id-token: write
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       steps:
         - uses: actions/deploy-pages@v4
           id: deployment
   ```
3. In GitHub → repo Settings → Pages → Build and deployment → Source:
   choose **GitHub Actions**.
4. Push to `main` — the site builds and publishes to GitHub Pages.

## Troubleshooting

- **"Build failed" on Vercel:** run `npm run build` locally first and fix
  any TypeScript errors it reports; the same build runs on Vercel.
- **Images not loading:** this project uses `next/image` with
  `images.unsplash.com` allowed in `next.config.mjs` — do not remove that
  `remotePatterns` entry.
- **Pushed to the wrong repo:** `git remote -v` to check, then
  `git remote set-url origin https://github.com/YOUR-USERNAME/the-capital-real-estate-nextjs.git`.
