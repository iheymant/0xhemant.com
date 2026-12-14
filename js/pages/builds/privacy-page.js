import { renderLayout } from "/js/layout/render-layout.js";
import { initializeLayout } from "/js/layout/initialize-layout.js";
import { initializeReadingProgress } from "/js/components/reading-progress/setup-reading-progress.js";
import { getBuild } from "/js/features/builds.js";
import { renderPrivacy } from "/js/components/builds/render-builds/render-privacy.js";

function renderPrivacyPage(build) {
  const app = document.querySelector("#app");
  if (!app || build?.visibility !== "public" || !build.privacy) return;
  app.innerHTML = `<div class="legal-page">${renderPrivacy(build.privacy, build.id)}</div>`;
}

renderLayout();
initializeLayout();
renderPrivacyPage(getBuild(document.body.dataset.build));
initializeReadingProgress();
