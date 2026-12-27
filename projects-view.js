/**
 * Shared Project Catalog Hydrator — arshad-professional
 * Updates the existing 3-card interactive gallery in place from ./data/projects.js
 * so project metadata stays synced with my-portfolio-site without breaking site.js controls.
 */
import { getProjectsByPortfolio } from './data/projects.js';

const GALLERY_ORDER = ['jaalnetra', 'mtech-cse-cas-course', 'movie-browser'];

function hydrateGalleryFromSharedData() {
  const cards = Array.from(document.querySelectorAll('.gallery .project-card'));
  if (!cards.length) return;

  const catalog = getProjectsByPortfolio('arshad-professional');
  const byId = new Map(catalog.map((p) => [p.id, p]));
  const selected = GALLERY_ORDER.map((id) => byId.get(id)).filter(Boolean);

  cards.forEach((card, index) => {
    const project = selected[index];
    if (!project) return;

    const img = card.querySelector('.project-art');
    const meta = card.querySelector('.meta');
    const title = card.querySelector('h3');
    const copy = card.querySelector('.project-copy > p:not(.meta)');
    const link = card.querySelector('a.text-link');
    const selectBtn = card.querySelector('.select-card');

    if (img && project.artAsset) {
      img.src = project.artAsset;
    }
    if (meta) {
      meta.textContent = `${project.category} · ${project.year}`;
    }
    if (title) {
      title.textContent = project.title;
    }
    if (copy) {
      copy.textContent = project.summary;
    }
    if (link) {
      const targetUrl =
        project.links.primaryUrl ||
        project.links.live ||
        project.links.repo ||
        project.links.reference ||
        '#';
      const label = project.links.primaryLabel || 'View project';
      link.href = targetUrl;
      link.innerHTML = `${label} <span aria-hidden="true">↗</span>`;
    }
    if (selectBtn) {
      selectBtn.setAttribute('aria-label', `Select ${project.title}`);
    }
    card.dataset.projectId = project.id;
  });
}

hydrateGalleryFromSharedData();
