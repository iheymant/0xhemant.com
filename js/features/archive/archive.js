import { buildsProjectsData } from "/js/features/builds.js";
import { renderBuildCard } from "/js/components/builds/build-card/render-build-card.js";

const filters = ["all", "live", "experimental", "conceptual"];
const sorters = {
  updated: (a, b) => (b.lastUpdatedDate ?? "").localeCompare(a.lastUpdatedDate ?? ""),
  name: (a, b) => a.name.localeCompare(b.name),
};
const publicBuilds = buildsProjectsData.filter((build) => build.visibility === "public");
const matches = (build, filter) => filter === "all" || build.status.toLowerCase() === filter;

function readState() {
  const params = new URLSearchParams(location.search);
  const status = params.get("status");
  const sort = params.get("sort");
  return {
    status: filters.includes(status) ? status : "all",
    sort: Object.hasOwn(sorters, sort) ? sort : "updated",
  };
}

function renderArchive(container) {
  const { status, sort } = readState();
  const shown = publicBuilds.filter((build) => matches(build, status)).sort(sorters[sort]);
  const buttons = filters
    .map((filter) => `<button type="button" class="archive-filter" data-filter="${filter}" aria-pressed="${filter === status}">${filter} (${publicBuilds.filter((build) => matches(build, filter)).length})</button>`)
    .join("");
  container.innerHTML = `
    <div class="builds-archive-header">
      <div class="archive-eyebrow">BUILD ARCHIVE</div>
      <h2 class="archive-title">Public Projects</h2>
      <p class="archive-description">Projects, experiments and ideas documented in public.</p>
      <div class="archive-count" aria-live="polite">Showing ${shown.length} public builds</div>
    </div>
    <div class="builds-archive-controls">
      ${buttons}
      <label>Sort
        <select data-sort>
          <option value="updated" ${sort === "updated" ? "selected" : ""}>Last updated</option>
          <option value="name" ${sort === "name" ? "selected" : ""}>Name</option>
        </select>
      </label>
    </div>
    <div class="builds-archive-grid">${shown.map(renderBuildCard).join("")}</div>
    ${shown.length ? "" : `<div class="archive-empty-state"><h3 class="archive-empty-title">No builds found</h3><p class="archive-empty-description">No projects match the ${status} filter.</p></div>`}
  `;
}

export function initializeArchive() {
  const container = document.querySelector(".builds-archive-container");
  if (!container) return;

  function update(key, value, focusSelector) {
    const params = new URLSearchParams(location.search);
    params.set(key, value);
    history.replaceState(null, "", `?${params}`);
    renderArchive(container);
    container.querySelector(focusSelector)?.focus();
  }

  container.addEventListener("click", (event) => {
    const filter = event.target.closest("[data-filter]")?.dataset.filter;
    if (filter) update("status", filter, `[data-filter="${filter}"]`);
  });
  container.addEventListener("change", (event) => {
    if (event.target.matches("[data-sort]")) update("sort", event.target.value, "[data-sort]");
  });
  renderArchive(container);
}
