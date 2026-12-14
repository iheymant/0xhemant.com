import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { escapeHtml } from "../../js/core/escape-html.js";
import { renderHead } from "./head.mjs";

const read = (file) => (existsSync(file) ? readFileSync(file, "utf8").replace(/\r\n/g, "\n") : "");

const currentTag = (html, pattern) => html.match(pattern)?.[1].replace(/\s+/g, " ").trim();

export function writePage(page, template = page.file) {
  const source = read(page.file) || read(template).replace(/data-build="[^"]*"/, `data-build="${page.buildId}"`);
  if (!source) throw new Error(`No shell to start from: ${page.file}`);
  const stylesheets = [...source.matchAll(/<link[^>]*?>/g)]
    .map(([tag]) => tag)
    .filter((tag) => tag.includes("stylesheet"))
    .map((tag) => "/" + tag.match(/href="([^"]+)"/)[1].replace(/^\//, ""));
  const fallback = `<noscript>
      <h1>${escapeHtml(page.title)}</h1>
      <p>${escapeHtml(page.description)}</p>
      <p>This site needs JavaScript. <a href="/">Home</a> · <a href="/builds/">Builds</a> · <a href="/support/">Support</a></p>
    </noscript>`;
  const output = (read(page.file) ? source : (page.rewrite?.(source) ?? source))
    .replace(/<head>[\s\S]*<\/head>/, () => renderHead(page, stylesheets))
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/g, "")
    .replace(/<body[^>]*>/, (body) => `${body}\n    ${fallback}`);
  mkdirSync(dirname(page.file), { recursive: true });
  writeFileSync(page.file, output);
}

export function staticPage(path, overrides = {}) {
  const file = path.slice(1) + (path.endsWith("/") ? "index.html" : "");
  const html = read(file);
  return {
    path,
    file,
    title: currentTag(html, /<title>([\s\S]*?)<\/title>/),
    description: currentTag(html, /name="description"\s+content="([^"]*)"/)?.replace(/&amp;/g, "&") ?? "Builds, tools and experiments by 0xhemant.",
    ...overrides,
  };
}
