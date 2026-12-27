# Arshad Siddiqui — Professional Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-GitHub%20Pages-111219?style=for-the-badge&logo=github)](https://arshad9999.github.io/arshad-professional/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-md--arshad--siddiqui-0077b5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/md-arshad-siddiqui/)
[![GitHub](https://img.shields.io/badge/GitHub-Arshad9999-181717?style=for-the-badge&logo=github)](https://github.com/Arshad9999)
<!-- CI status badge slot: add GitHub Actions workflow badge URL here once .github/workflows/ is configured -->

> **Live Portfolio:** [https://arshad9999.github.io/arshad-professional/](https://arshad9999.github.io/arshad-professional/)  
> **Source:** [https://github.com/Arshad9999/arshad-professional](https://github.com/Arshad9999/arshad-professional)

Secondary portfolio presenting selected engineering projects, applied research, experience, credentials, and consulting/freelance services by **Mohammad Arshad Siddiqui**.

---

## Architecture

- **Stack:** Static HTML, CSS, and Vanilla JavaScript deployed via GitHub Pages. No build step, bundler, or API keys required.
- **Asset Strategy:** All images and the self-hosted `geist-latin.woff2` font are served locally via relative paths inside `assets/`.
- **Key Files:**
  - `index.html` — Engineering projects, research direction, experience timeline, and credentials.
  - `freelance.html` — Consulting/freelance services, pricing, booking terms, and request links.
  - `recommendations.html` — Dated recommendations with original source links.
  - `styles.css`, `site.js`, `art.js` — Layout, responsive navigation, gallery interactions, and canvas artwork.
  - `tests/test_portfolio.py` — Automated checks for local links, fragment targets, and booking destinations.
- **CI/CD Status:** Relies on default GitHub Pages static deployment. Automated checks have not yet been added under `.github/workflows/`.

---

## Local Setup & Tests

Run from the root of the cloned repository (ensure the directory is named `arshad-professional`):

```bash
git clone https://github.com/Arshad9999/arshad-professional.git
cd arshad-professional

# Serve from parent directory so relative subpath matches GitHub Pages
python3 -m http.server 8421 --bind 127.0.0.1 --directory ..
```

Open `http://127.0.0.1:8421/arshad-professional/` in your browser. You can also open `index.html` directly because all assets use relative paths.

### Run Verification Tests

```bash
python3 -m unittest discover -s tests
```
