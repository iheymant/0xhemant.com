import { builds } from "/data/builds/index.js";

const fallbackImage = "/assets/branding/logo/logo-512-primary.svg";

function normalizeBuild(build) {
  const missing = ["id", "name", "status"].filter((key) => !build[key]);
  if (missing.length && location.hostname === "localhost") {
    console.warn(`Build ${build.id ?? "(no id)"} is missing: ${missing.join(", ")}`);
  }
  return {
    visibility: "private",
    priority: 99,
    featured: false,
    category: [],
    highlights: [],
    resourceLinks: [],
    stack: [],
    screenshots: [],
    changelog: [],
    sections: [],
    thumbnail: fallbackImage,
    logo: fallbackImage,
    ...build,
    pages: { overview: `/builds/${build.id}/`, ...build.pages },
  };
}

export const buildsProjectsData = builds.map(normalizeBuild);

export function getBuild(id) {
  return buildsProjectsData.find((build) => build.id === id);
}
