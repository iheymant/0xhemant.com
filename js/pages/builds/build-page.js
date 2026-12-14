import { renderLayout } from "/js/layout/render-layout.js";
import { initializeLayout } from "/js/layout/initialize-layout.js";
import { initializeReadingProgress } from "/js/components/reading-progress/setup-reading-progress.js";
import { initializeLightbox } from "/js/features/lightbox/lightbox.js";
import { getBuild } from "/js/features/builds.js";
import { createBuildHeroMarkup } from "/js/components/builds/render-builds/create-build-hero-markup.js";
import { renderLinks } from "/js/components/builds/render-builds/render-links.js";
import { renderMetaData } from "/js/components/builds/render-builds/render-metadata.js";
import { renderOverview } from "/js/components/builds/render-builds/render-content-overview.js";
import { renderBuildGallery } from "/js/components/builds/render-builds/render-builds-gallery.js";

function renderChangelog(entries = []) {
  if (!entries.length) return "";
  const items = [...entries]
    .reverse()
    .map((entry) => `
      <h3>${entry.version} · <time datetime="${entry.date}">${entry.date}</time></h3>
      <ul>${[...entry.changes, ...(entry.fixed ?? [])].map((change) => `<li>${change}</li>`).join("")}</ul>`)
    .join("");
  return `<section class="build-changelog container"><h2>Changelog</h2>${items}</section>`;
}

function applyBuildLook(build) {
  if (build?.theme && build.theme !== "auto") {
    document.body.dataset.forcedTheme = build.theme;
    document.documentElement.dataset.theme = build.theme;
  }
  if (build?.accent) {
    document.body.style.setProperty("--accent", build.accent);
    document.body.style.setProperty("--primary", build.accent);
  }
}

function renderBuildPage(build) {
  const container = document.querySelector(".build-content-container");
  if (!container || build?.visibility !== "public") return;
  container.innerHTML = `
    <div class="build-page ${build.id}-page">
      ${createBuildHeroMarkup(build)}
      ${renderLinks(build)}
      ${renderBuildGallery(build.screenshots)}
      ${renderOverview({ sections: build.sections })}
      ${renderChangelog(build.changelog)}
      ${renderMetaData(build)}
    </div>
  `;
}

applyBuildLook(getBuild(document.body.dataset.build));
renderLayout();
initializeLayout();
renderBuildPage(getBuild(document.body.dataset.build));
initializeReadingProgress();
initializeLightbox();
