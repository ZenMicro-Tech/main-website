# Deploy

The site is built by GitHub Actions and published to the `gh-pages` branch.
The `main` branch contains source only — no built artifacts.

## How it works

[`.github/workflows/build-and-deploy.yml`](.github/workflows/build-and-deploy.yml)
runs on every push to `main` that touches `code/**` (or the workflow itself):

1. Checks out `main`.
2. `npm ci` in `code/`.
3. `npm run build` produces `code/out/` (Next static export).
4. Pushes the contents of `code/out/` to the **root** of the `gh-pages`
   branch as a single orphan commit (history is replaced each run).

Any host that auto-pulls from `gh-pages` will see the latest build.

## One-time GitHub setup

1. Repo **Settings → Actions → General → Workflow permissions** →
   **Read and write permissions** → Save.
   (Required so `GITHUB_TOKEN` can push to `gh-pages`.)
2. Repo **Settings → Secrets and variables → Actions** → add
   `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and
   `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. The contact form does not work without
   them, and the build logs a warning if any are missing.
3. (Optional) Repo **Settings → Secrets and variables → Actions** →
   add `NEXT_PUBLIC_GA_MEASUREMENT_ID` and/or `NEXT_PUBLIC_GOOGLE_ADS_ID` if
   you want analytics/ads tracking on the deployed site. The build works
   fine without them — the tracking scripts simply won't render.

## Manual deploy

GitHub → **Actions** tab → **Build & deploy site** → **Run workflow**.

## Local development

```bash
cd code
npm install
npm run dev
```

Local `npm run build`, `npm run build:html_public`, `npm run build:root` all
still work for testing — their outputs are gitignored so you won't
accidentally commit them to `main`.

## Publishing a blog post

See [code/BLOG-SETUP.md](code/BLOG-SETUP.md). Short version: add an `.mdx`
file in `code/src/content/blog/`, commit to `main`, the workflow rebuilds
and publishes within a few minutes.
