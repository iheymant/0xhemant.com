import { renderLayout } from "/js/layout/render-layout.js";
import { initializeLayout } from "/js/layout/initialize-layout.js";
import { legalPages } from "/data/legal/index.js";
import { supportSettings } from "/data/site.js";

function renderLegalPage(page) {
  const app = document.querySelector("#app");
  if (!app || !page) return;
  const email = supportSettings.email;
  const contact = email ? `<a href="mailto:${email}">${email}</a>` : "[contact email not set]";
  const sections = page.id === "notice"
    ? page.sections
    : [...page.sections, { id: "contact", title: "Contact", paragraphs: [contact] }];
  app.innerHTML = `
    <article class="legal-document container">
      <h1>${page.title}</h1>
      <p>Last updated: ${page.updated}</p>
      <nav aria-label="Contents"><ul>
        ${sections.map(({ id, title }) => `<li><a href="#${id}">${title}</a></li>`).join("")}
      </ul></nav>
      ${sections.map(({ id, title, paragraphs }) => `
        <section id="${id}">
          <h2><a href="#${id}">${title}</a></h2>
          ${paragraphs.map((text) => `<p>${text}</p>`).join("")}
        </section>`).join("")}
    </article>
  `;
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

renderLayout();
initializeLayout();
renderLegalPage(legalPages.find((page) => page.id === document.body.dataset.legal));
