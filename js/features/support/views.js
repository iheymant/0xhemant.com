import { supportFields, supportTypes } from "/data/support.js";
import { buildsProjectsData } from "/js/features/builds.js";
import { escapeHtml } from "/js/core/escape-html.js";

const publicBuilds = buildsProjectsData.filter((build) => build.visibility === "public");

function renderField(name, selectedBuild) {
  const { label, type, required, limit } = supportFields[name];
  const attributes = `id="support-${name}" name="${name}" ${required ? "required" : ""} ${limit ? `maxlength="${limit}"` : ""}`;
  let control = `<input type="text" ${attributes}>`;
  if (type === "textarea") control = `<textarea rows="4" ${attributes}></textarea>`;
  if (type === "build-select") {
    const options = [{ id: "website", name: "This website" }, ...publicBuilds]
      .map(({ id, name }) => `<option value="${id}" ${id === selectedBuild ? "selected" : ""}>${escapeHtml(name)}</option>`)
      .join("");
    control = `<select ${attributes}>${options}</select>`;
  }
  return `<label for="support-${name}">${label}</label>${control}`;
}

export function renderChooser() {
  const buttons = Object.entries(supportTypes)
    .map(([id, { label }]) => `<button type="button" class="btn btn-secondary" data-type="${id}">${label}</button>`)
    .join("");
  return `<h1 tabindex="-1">How can I help?</h1><div class="support-choices">${buttons}</div>`;
}

export function renderForm(type, selectedBuild) {
  const { label, fields } = supportTypes[type];
  return `
    <button type="button" class="btn btn-text" data-back>← Back</button>
    <h1 tabindex="-1">${label}</h1>
    <form class="support-form">
      ${fields.map((name) => renderField(name, selectedBuild)).join("")}
      <label class="support-check"><input type="checkbox" name="technical"> Include technical details (shown in the preview)</label>
      <button class="btn btn-primary">Review message</button>
    </form>
    <div class="support-preview" aria-live="polite"></div>
  `;
}

export function renderPreview({ to, subject, body }) {
  const isLong = encodeURIComponent(body).length > 1800;
  return `
    <h2>Preview</h2>
    <p>To: ${to ? escapeHtml(to) : "no address is set up for this yet"}</p>
    <p>Subject: ${escapeHtml(subject)}</p>
    <pre>${escapeHtml(body)}</pre>
    ${isLong ? "<p>This message may be too long for some email apps. Copy it instead.</p>" : ""}
    <button type="button" class="btn btn-primary" data-send ${to ? "" : "disabled"}>Open in email app</button>
    <button type="button" class="btn btn-secondary" data-copy>Copy message</button>
    <p class="support-status"></p>
  `;
}
