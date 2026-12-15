# AWS re:Invent 2026: Partner Announcements

Static site (no build step). Content lives in `site/data.js`.

## Preview locally
Open `site/index.html` in a browser.

## Deploy to GitHub Pages
1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repository, go to Settings > Pages and set Source to "GitHub Actions".
3. Each push to `main` runs `.github/workflows/pages.yml` and publishes `site/`.
