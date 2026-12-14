import { renderLayout } from "/js/layout/render-layout.js";
import { initializeLayout } from "/js/layout/initialize-layout.js";
import { getTimeline } from "/js/features/updates/timeline.js";

renderLayout();
initializeLayout();

document.querySelector("#app").innerHTML = `
  <article class="legal-document container">
    <h1>Updates</h1>
    <ul class="updates-list">
      ${getTimeline()
        .map(({ date, href, title }) => `<li><time datetime="${date}">${date}</time> <a href="${href}">${title}</a></li>`)
        .join("")}
    </ul>
  </article>
`;
