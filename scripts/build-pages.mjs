import { site } from "../data/site.js";
import { builds } from "../data/builds/index.js";
import { legalPages } from "../data/legal/index.js";
import { bundleCss } from "./lib/bundle-css.mjs";
import { writeHeaders } from "./lib/headers.mjs";
import { writeFeed, writeSitemap } from "./lib/feeds.mjs";
import { staticPage, writePage } from "./lib/shell.mjs";

const pages = [
  staticPage("/", { jsonLd: { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url } }),
  staticPage("/builds/"),
  staticPage("/builds/live/"),
  staticPage("/builds/experimental/"),
  staticPage("/builds/conceptual/"),
  staticPage("/builds/resonance/demo/"),
  staticPage("/support/"),
  staticPage("/thoughts/", { title: "Thoughts | 0xhemant", noindex: true }),
  staticPage("/404.html", { title: "Page not found | 0xhemant", noindex: true }),
];

for (const page of pages) writePage(page);

const buildPages = builds.filter((build) => build.visibility === "public" && build.sections);

for (const build of buildPages) {
  const path = `/builds/${build.id}/`;
  const page = {
    path,
    file: `builds/${build.id}/index.html`,
    buildId: build.id,
    title: build.seo?.title ?? `${build.name} | ${site.name}`,
    description: build.seo?.description ?? build.description,
    image: build.seo?.ogImage,
    lastmod: build.lastUpdatedDate,
    jsonLd: { "@context": "https://schema.org", "@type": "SoftwareApplication", name: build.name, description: build.description, url: site.url + path },
  };
  writePage(page, "builds/tracekeep/index.html");
  pages.push(page);

  if (build.repo) {
    const changelog = {
      path: `${path}changelog/`,
      file: `builds/${build.id}/changelog/index.html`,
      buildId: build.id,
      title: `Changelog | ${build.name}`,
      description: `Release notes for ${build.name}.`,
      noindex: true,
      rewrite: (html) => html.replace("/js/pages/builds/privacy-page.js", "/js/pages/builds/changelog-page.js"),
    };
    writePage(changelog, "builds/tracekeep/privacy/index.html");
    pages.push(changelog);
  }

  if (!build.privacy) continue;
  const privacy = {
    path: `${path}privacy/`,
    file: `builds/${build.id}/privacy/index.html`,
    buildId: build.id,
    title: `Privacy Policy | ${build.name}`,
    description: `How ${build.name} handles your data.`,
  };
  writePage(privacy, "builds/tracekeep/privacy/index.html");
  pages.push(privacy);
}

for (const legal of legalPages) {
  const page = {
    path: `/legal/${legal.id}/`,
    file: `legal/${legal.id}/index.html`,
    title: `${legal.title} | ${site.name}`,
    description: legal.description,
    lastmod: legal.updated,
    rewrite: (html) =>
      html
        .replace(/data-build="[^"]*"/, `data-legal="${legal.id}"`)
        .replace("/js/pages/builds/privacy-page.js", "/js/features/legal/legal-page.js"),
  };
  writePage(page, "builds/tracekeep/privacy/index.html");
  pages.push(page);
}

const updatesPage = {
  path: "/updates/",
  file: "updates/index.html",
  title: `Updates | ${site.name}`,
  description: "News and changelogs for every Build.",
  rewrite: (html) =>
    html
      .replace(/ data-build="[^"]*"/, "")
      .replace("/js/pages/builds/privacy-page.js", "/js/features/updates/updates-page.js"),
};
writePage(updatesPage, "builds/tracekeep/privacy/index.html");
pages.push(updatesPage);

bundleCss();
writeHeaders();
writeFeed();
writeSitemap(pages);
console.log(`Wrote ${pages.length} pages and sitemap.xml`);
