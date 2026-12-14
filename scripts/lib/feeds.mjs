import { writeFileSync } from "node:fs";
import { site } from "../../data/site.js";
import { escapeHtml } from "../../js/core/escape-html.js";
import { getTimeline } from "../../js/features/updates/timeline.js";

export function writeFeed() {
  const timeline = getTimeline();
  const entries = timeline.map(
    (item, index) =>
      `  <entry><id>${site.url}/updates/#${item.date}-${timeline.length - index}</id><title>${escapeHtml(item.title)}</title><link href="${site.url}${item.href}"/><updated>${item.date}T00:00:00Z</updated></entry>`,
  );
  writeFileSync("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">\n  <id>${site.url}/</id>\n  <title>${site.name} updates</title>\n  <author><name>${site.name}</name></author>\n  <updated>${timeline[0].date}T00:00:00Z</updated>\n${entries.join("\n")}\n</feed>\n`);
}

export function writeSitemap(pages) {
  const urls = pages
    .filter((page) => !page.noindex)
    .map((page) => `  <url><loc>${site.url}${page.path}</loc>${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ""}</url>`);

  writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
}
