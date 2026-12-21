import { escapeHtml } from "/js/core/escape-html.js";

export function parseChangelog(markdown) {
  const versions = [];
  let version = null;
  let group = null;

  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const heading = line.match(/^##\s+\[?v?([^\]\s]+)\]?(?:\s*[-–—]\s*(\d{4}-\d{2}-\d{2}))?/);

    if (heading) {
      version = /unreleased/i.test(heading[1]) ? null : { version: heading[1], date: heading[2] ?? "", groups: [] };
      if (version) versions.push(version);
      group = null;
      continue;
    }
    if (!version) continue;

    const title = line.match(/^###\s+(.+)/);
    if (title) {
      group = { type: title[1].trim(), items: [] };
      version.groups.push(group);
      continue;
    }

    const item = line.match(/^\s*[-*]\s+(.+)/);
    if (item) {
      if (!group) {
        group = { type: "Changes", items: [] };
        version.groups.push(group);
      }
      group.items.push(item[1]);
    }
  }
  return versions;
}

export function parseReleaseBody(body) {
  const groups = [];
  let group = null;

  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || /^\**full changelog/i.test(line)) continue;

    const title = line.match(/^#{1,6}\s+(.+)/);
    if (title) {
      group = { type: title[1].replace(/[*_]/g, "").trim(), items: [] };
      groups.push(group);
      continue;
    }

    if (!group) {
      group = { type: "Changes", items: [] };
      groups.push(group);
    }
    group.items.push(line.replace(/^[-*]\s+/, ""));
  }
  return groups.filter((entry) => entry.items.length);
}

export function formatInline(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener noreferrer">$1</a>')
    .replace(/(?<![">=])(https:\/\/[^\s<]+)/g, (url) => {
      const pull = url.match(/\/pull\/(\d+)$/);
      return `<a href="${url}" rel="noopener noreferrer">${pull ? `#${pull[1]}` : url}</a>`;
    });
}
