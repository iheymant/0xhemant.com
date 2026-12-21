import { escapeHtml } from "/js/core/escape-html.js";
import { formatInline } from "./parse.js";

const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric" }) : "";

export function renderGroups(groups) {
  return groups
    .map(({ type, items }) => `
      <div class="changelog-group" data-type="${escapeHtml(type.toLowerCase())}">
        <h3 class="changelog-label">${escapeHtml(type)}</h3>
        <ul>${items.map((item) => `<li>${formatInline(item)}</li>`).join("")}</ul>
      </div>`)
    .join("");
}

export function renderSkeleton() {
  return '<div class="changelog-skeleton" aria-busy="true" aria-label="Loading changelog"><span></span><span></span><span></span></div>';
}

export function renderFallback(href, label) {
  return `<p class="changelog-fallback">We couldn't load this right now. <a href="${href}" rel="noopener noreferrer">${label}</a></p>`;
}

function limitItems(groups, max = 8) {
  let left = max;
  const shown = groups
    .map((group) => {
      const items = group.items.slice(0, Math.max(left, 0));
      left -= items.length;
      return { ...group, items };
    })
    .filter((group) => group.items.length);
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  return { shown, hidden: total - (max - Math.max(left, 0)) };
}

export function renderLatest(release, source, allGroups) {
  const { shown: groups, hidden } = limitItems(allGroups);
  const tag = escapeHtml(release.name || release.tag);
  const body = groups.length ? renderGroups(groups) : "";
  return `
    <article class="changelog-card">
      <header class="changelog-card-header">
        <span class="changelog-pill">Latest release</span>
        <h2>${tag}</h2>
        <time datetime="${escapeHtml(release.date)}">${formatDate(release.date)}</time>
      </header>
      ${body}
      ${hidden > 0 ? `<p class="changelog-more">and ${hidden} more in the full changelog</p>` : ""}
      <a class="btn btn-secondary" href="${source.page}">Full changelog</a>
    </article>`;
}

export function renderTimeline(versions) {
  return versions
    .map(({ version, date, groups }, index) => `
      <article class="changelog-entry" id="v${escapeHtml(version)}">
        <header class="changelog-entry-header">
          <h2 class="changelog-version">${escapeHtml(version)}</h2>
          <time datetime="${escapeHtml(date)}">${formatDate(date)}</time>
        </header>
        ${index < 5 ? renderGroups(groups) : `<details><summary>Show changes</summary>${renderGroups(groups)}</details>`}
      </article>`)
    .join("");
}
