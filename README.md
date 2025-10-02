Simple Weather Dashboard
========================

This is a single-file static weather dashboard (index.html) that uses the OpenWeatherMap API.

Quick local test
----------------
- Open `index.html` directly in your browser, or run a local static server.

PowerShell (simple):

```powershell
# from repository root
python -m http.server 8000
# then open http://localhost:8000
```

Or double-click `index.html` (it will open in your default browser).

Deploy to GitHub Pages (manual)
-------------------------------
1. Commit and push your code to a GitHub repository (example commands):

```powershell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

2. Go to your repository on GitHub -> Settings -> Pages.
3. Under 'Source', select "Deploy from a branch" and choose branch `main` and folder `/ (root)`.
4. Save. GitHub will publish your site at `https://<your-username>.github.io/<your-repo>/` (may take a minute).

Automatic deploy with GitHub Actions (recommended)
---------------------------------------------------
You can add a GitHub Actions workflow to automatically publish the repository root to GitHub Pages whenever you push to `main`.
Create the file `.github/workflows/pages.yml` with the following contents:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [ main ]
permissions:
  pages: write
  id-token: write
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Upload artifact for GitHub Pages
        uses: actions/upload-pages-artifact@v1
        with:
          path: ./
  deploy:
    needs: build-and-deploy
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        uses: actions/deploy-pages@v1
```

After you push that workflow, GitHub Actions will automatically publish the repository root to Pages on each push to `main`.

Important: API key & security
-----------------------------
- This project currently includes an OpenWeatherMap API key in `index.html`. Client-side keys are public when the site is served. If you don't want the key public:
  - Use a small backend / serverless function to keep the key private and call the OpenWeather API from the server.
  - Or use a platform that supports serverless functions (Netlify, Vercel) and call the function from the client.

Next steps I can do for you
---------------------------
- Remove the hardcoded API key and add an example `.env.example` and README instructions.
- Add the GitHub Actions workflow file so pushes automatically deploy to GitHub Pages.
- Add a tiny Node static server + npm scripts.

Netlify serverless proxy (optional, keeps API key secret)
--------------------------------------------------------
This repository includes an example Netlify Function at `netlify/functions/weather.js` that proxies requests to OpenWeatherMap using an environment variable `OPENWEATHER_API_KEY`.

To deploy on Netlify:
1. Create a Netlify site connected to this GitHub repository.
2. In Netlify site settings, set an environment variable `OPENWEATHER_API_KEY` to your API key.
3. Netlify will automatically detect the `netlify/functions` folder and deploy the function at `/.netlify/functions/weather`.
4. The client will try the proxy first and fall back to the direct API if the proxy isn't available.

CI/CD: GitHub Pages workflow
---------------------------
I also added a GitHub Actions workflow at `.github/workflows/pages.yml` that will publish the repository root to GitHub Pages on push to `main`.

Tell me which of the next steps you'd like me to implement and I'll do it.