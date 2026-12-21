import { navUpdates } from "../../../data/nav-updates/updates.js";

export function getTimeline() {
  return navUpdates
    .map(({ title, href, publishedAt }) => ({ title, href, date: publishedAt }))
    .sort((a, b) => b.date.localeCompare(a.date))
    ;
}
