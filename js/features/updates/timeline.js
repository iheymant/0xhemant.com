import { navUpdates } from "../../../data/nav-updates/updates.js";
import { builds } from "../../../data/builds/index.js";

export function getTimeline() {
  const announcements = navUpdates.map(({ title, href, publishedAt }) => ({ title, href, date: publishedAt }));
  const changes = builds
    .filter((build) => build.visibility === "public")
    .flatMap((build) =>
      (build.changelog ?? []).map((entry) => ({
        title: `${build.name} ${entry.version}: ${[...entry.changes, ...(entry.fixed ?? [])].join("; ")}`,
        href: build.sections ? `/builds/${build.id}/` : "/builds/resonance/demo/",
        date: entry.date,
      })),
    );
  return [...announcements, ...changes].sort((a, b) => b.date.localeCompare(a.date));
}
