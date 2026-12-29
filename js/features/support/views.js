import { supportFields, supportTypes } from "/data/support.js";
import { buildsProjectsData } from "/js/features/builds.js";
import { escapeHtml } from "/js/core/escape-html.js";

const publicBuilds = buildsProjectsData.filter(
  (build) => build.visibility === "public",
);

function renderField(name, selectedBuild) {
  const { label, type, required, limit, placeholder } = supportFields[name];
  const attributes = `id="support-${name}" name="${name}" ${required ? "required" : ""} ${limit ? `maxlength="${limit}"` : ""} ${placeholder ? `placeholder="${placeholder}"` : ""}` ;
  let control = `<input type="text" ${attributes}>`;
  if (type === "textarea")
    control = `<textarea rows="4" ${attributes}></textarea>`;
  if (type === "build-select") {
    const options = [{ id: "website", name: "This website" }, ...publicBuilds]
      .map(
        ({ id, name }) =>
          `<option value="${id}" ${id === selectedBuild ? "selected" : ""}>${escapeHtml(name)}</option>`,
      )
      .join("");
    control = `<select ${attributes}>${options}</select>`;
  }
  return `<div class="support-field"><label for="support-${name}">${label}</label>${control}</div>`;
}

const svg = (paths) =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const icons = {
  bug: svg(
    '<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M9 8a3 3 0 0 1 6 0M4 13h4M16 13h4M5 7l3 2M19 7l-3 2M5 19l3-2M19 19l-3-2"/>',
  ),
  spark: svg(
    '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 16v4M17 18h4"/>',
  ),
  mail: svg(
    '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 5 8-5"/>',
  ),
  dots: svg(
    '<circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/>',
  ),
};

export function renderChooser() {
  const cards = Object.entries(supportTypes)
    .map(
      ([id, { label, hint, icon }]) => `
      <button type="button" class="support-card" data-type="${id}">
        <span class="support-card-icon">${icons[icon]}</span>
        <span class="support-card-text"><strong>${label}</strong><small>${hint}</small></span>
        <span class="support-card-arrow" aria-hidden="true">→</span>
      </button>`,
    )
    .join("");
  return `
    <header class="support-header">
      <p class="support-eyebrow">Support</p>
      <h1 tabindex="-1">How can I help?</h1>
      <p>Pick what fits best. Your message opens in your own email app, so you can review it before sending.</p>
    </header>
    <div class="support-choices">${cards}</div>`;
}

export function renderForm(type, selectedBuild) {
  const { label, hint, fields } = supportTypes[type];
  return `
    <button type="button" class="support-back" data-back><span aria-hidden="true">←</span> All options</button>
    <header class="support-header">
      <h1 tabindex="-1">${label}</h1>
      <p>${hint}</p>
    </header>
    <form class="support-form support-panel">
      ${fields.map((name) => renderField(name, selectedBuild)).join("")}
      <label class="support-check"><input type="checkbox" name="technical"> <span>Include technical details<small>Browser, screen size and theme. You can see exactly what is added in the preview.</small></span></label>
      <button class="btn btn-primary support-submit">Review message</button>
    </form>
    <div class="support-preview" aria-live="polite"></div>
  `;
}

export function renderPreview({ to, subject, body }) {
  const isLong = encodeURIComponent(body).length > 1800;
  return `
    <section class="support-panel support-review">
      <h2>Review your message</h2>
      <dl class="support-meta">
        <dt>To</dt><dd>${to ? escapeHtml(to) : "no address is set up for this yet"}</dd>
        <dt>Subject</dt><dd>${escapeHtml(subject)}</dd>
      </dl>
      <pre>${escapeHtml(body)}</pre>
      ${isLong ? '<p class="support-note">This message may be too long for some email apps. Copy it instead.</p>' : ""}
      <div class="support-actions">
        <button type="button" class="btn btn-primary" data-send ${to ? "" : "disabled"}>Open in email app</button>
        <button type="button" class="btn btn-secondary" data-copy>Copy message</button>
      </div>
      <p class="support-status" role="status"></p>
    </section>
  `;
}
