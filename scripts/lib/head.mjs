import { site } from "../../data/site.js";
import { escapeHtml } from "../../js/core/escape-html.js";

export const themeScript = `<script>
      (() => {
        let mode;
        try { mode = localStorage.getItem("theme"); } catch {}
        const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        document.documentElement.dataset.theme = mode && mode !== "system" ? mode : system;
      })();
    </script>`;

export function renderHead(page, stylesheets) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const url = site.url + page.path;
  const image = site.url + (page.image ?? site.ogImage);
  const jsonLd = page.jsonLd
    ? `\n    <script type="application/ld+json">${JSON.stringify(page.jsonLd).replace(/</g, "\\u003c")}</script>`
    : "";
  return `<head>
    <meta charset="UTF-8" />
    ${themeScript}
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="theme-color" content="#ffffff" />
    <link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />${page.noindex ? '\n    <meta name="robots" content="noindex" />' : `\n    <link rel="canonical" href="${url}" />`}
    <meta property="og:site_name" content="${site.name}" />
    <meta property="og:locale" content="${site.locale}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" type="image/svg+xml" href="/assets/branding/favicon/favicon-32-primary-normal-border.svg" />
    <link rel="apple-touch-icon" href="/assets/branding/favicon/0xhemant-touch-icon.png" />
    <link rel="manifest" href="/manifest.webmanifest" />
${stylesheets.map((href) => `    <link rel="stylesheet" href="${href}" />`).join("\n")}${jsonLd}
  </head>`;
}
