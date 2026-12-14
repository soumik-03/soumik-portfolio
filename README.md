# Soumik Bandyopadhyay — Portfolio Website

Zero-build static portfolio built for **GitHub Pages**, highlighting SaaS Operations experience (Springworks) alongside AI automations (`ai-faq-rag` / Lumen Chat) and web development projects.

## Local Preview

Open a terminal in this folder and start any static server:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Deploy to GitHub Pages

### Option 1: Personal Site (`https://soumik-03.github.io`)
1. Create a public repository on GitHub named **`soumik-03.github.io`**.
2. Push this folder to `main`:
   ```bash
   git init
   git add index.html styles.css script.js favicon.svg .nojekyll README.md
   git commit -m "feat: initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/soumik-03/soumik-03.github.io.git
   git push -u origin main
   ```
3. In GitHub → **Settings → Pages**, ensure **Source** is set to **Deploy from a branch** (`main` / `(root)`).

### Option 2: Project Repository (`https://soumik-03.github.io/port/`)
1. Create a repository (e.g. `port`) and push the files above to `main`.
2. In **Settings → Pages**, select **Deploy from a branch** → `main` → `/ (root)`. All asset paths in `index.html` are relative (`./`), so it works cleanly on subpaths too.
