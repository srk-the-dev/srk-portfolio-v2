# SRK Portfolio — React + Vite

A responsive software developer portfolio built with beginner-friendly React components, JavaScript (JSX), Vite, CSS and Lucide React icons.

## Run locally

1. Install a recent Node.js LTS release.
2. Open this folder in VS Code.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Update your content

- Edit your profile, skills, experiences and project details in `src/data/portfolio.js`.
- Set each project's `liveUrl` to its full live link, and `repoUrl` to its GitHub repository URL. Leave them empty when not available.
- Update `public/Siva_ATS_Optimized_Resume.pdf` when your résumé changes.
- The individual page sections are in `src/components/`.
- Site styling is in `src/index.css` and `src/App.css`.

## GitHub Pages

The project uses relative asset URLs, so it can work in a GitHub Pages repository subdirectory as well as on a root domain. A GitHub Actions workflow is included.

1. Review the content and PDF (it contains personal contact details).
2. Make a new public repository on GitHub (for example `srk-portfolio-v2`) without a README, or clone and carefully update your existing repository without overwriting its history.
3. In a new project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Build React Vite portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```
4. In GitHub, choose Settings → Pages → Build and deployment → Source → GitHub Actions.
5. In Actions, run the included Deploy portfolio workflow if necessary. The workflow builds the `dist` directory and deploys it.
6. Open the Pages URL: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

For subsequent changes, commit and push them to main; the workflow redeploys automatically.

## Production build locally

```bash
npm run build
npm run preview
```

See [Vite static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).
