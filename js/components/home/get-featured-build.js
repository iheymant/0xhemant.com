import { buildsProjectsData } from "/js/features/builds.js";

export function getFeaturedBuild() {
  return buildsProjectsData.find(
    (build) => build.featured && build.visibility === "public",
  );
}
