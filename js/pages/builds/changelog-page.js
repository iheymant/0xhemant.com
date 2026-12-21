import { renderLayout } from "/js/layout/render-layout.js";
import { initializeLayout } from "/js/layout/initialize-layout.js";
import { escapeHtml } from "/js/core/escape-html.js";
import { getBuild } from "/js/features/builds.js";
import { getSource } from "/js/features/changelog/config.js";
import { getChangelogText } from "/js/features/changelog/github.js";
import { parseChangelog } from "/js/features/changelog/parse.js";
import { renderFallback, renderSkeleton, renderTimeline } from "/js/features/changelog/render.js";

renderLayout();
initializeLayout();

const build = getBuild(document.body.dataset.build);
const source = getSource(build);
const app = document.querySelector("#app");

if (app && source) {
  const name = escapeHtml(build.name);
  app.innerHTML = `
    <article class="changelog-page container">
      <header class="changelog-head">
        <a class="changelog-back" href="/builds/${build.id}/"><span aria-hidden="true">←</span> ${name}</a>
        <h1>Changelog</h1>
        <p>Every released version of ${name}, latest is on the top.</p>
        <div class="changelog-actions">
          <a class="btn btn-secondary" href="${source.links.file}" target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
          <a class="btn btn-text" href="${source.links.release}" target="_blank" rel="noopener noreferrer">Latest release <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <div class="changelog-list">${renderSkeleton()}</div>
    </article>`;

  app.querySelector(".changelog-back").addEventListener("click", (event) => {
    const cameFromBuild = document.referrer.startsWith(`${location.origin}/builds/${build.id}/`) && !document.referrer.includes("/changelog/");
    if (!cameFromBuild || history.length < 2) return;
    event.preventDefault();
    history.back();
  });

  const list = app.querySelector(".changelog-list");

  try {
    const versions = parseChangelog(await getChangelogText(source));
    if (!versions.length) throw new Error("No versions found");
    list.innerHTML = renderTimeline(versions);
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  } catch {
    list.innerHTML = renderFallback(source.links.file, "Open the changelog on GitHub");
  }
}
