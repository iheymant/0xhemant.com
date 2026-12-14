import { builds } from "../builds/index.js";

export const screenshotsByProject = Object.fromEntries(
  builds.map((build) => [build.id, build.screenshots ?? []]),
);
