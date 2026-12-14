import { renderLayout } from "/js/layout/render-layout.js";
import { initializeLayout } from "/js/layout/initialize-layout.js";
import { renderBuildSection } from "/js/components/builds/render-builds/render-builds-section.js";

renderLayout();
initializeLayout();

const app = document.querySelector("#app");
if (app) app.innerHTML = renderBuildSection(document.body.dataset.status);
