import { supportTypes } from "/data/support.js";
import { supportSettings } from "/data/site.js";
import { createMessage } from "./message.js";
import { renderChooser, renderForm, renderPreview } from "./views.js";

export function initializeSupport() {
  const stage = document.querySelector(".support-stage");
  if (!stage) return;
  let message;

  function showStep(moveFocus) {
    const params = new URLSearchParams(location.search);
    const type = params.get("type");
    stage.innerHTML = Object.hasOwn(supportTypes, type) ? renderForm(type, params.get("build")) : renderChooser();
    if (moveFocus) stage.querySelector("h1").focus();
  }

  function goTo(search) {
    history.pushState(null, "", `${location.pathname}${search}`);
    showStep(true);
  }

  stage.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.type) goTo(`?type=${button.dataset.type}`);
    if ("back" in button.dataset) goTo("");
    const status = stage.querySelector(".support-status");
    if ("send" in button.dataset) {
      const transport = await import(`./transports/${supportSettings.transport}.js`);
      status.textContent = await transport.send(message);
    }
    if ("copy" in button.dataset) {
      try {
        await navigator.clipboard.writeText(`To: ${message.to}\nSubject: ${message.subject}\n\n${message.body}`);
        status.textContent = "Copied.";
      } catch {
        status.textContent = "Could not copy. Select the preview text instead.";
      }
    }
  });

  stage.addEventListener("submit", (event) => {
    event.preventDefault();
    message = createMessage(new URLSearchParams(location.search).get("type"), event.target);
    stage.querySelector(".support-preview").innerHTML = renderPreview(message);
  });

  stage.addEventListener("input", () => {
    const preview = stage.querySelector(".support-preview");
    if (preview) preview.innerHTML = "";
  });

  window.addEventListener("popstate", () => showStep(true));
  showStep(false);
}
