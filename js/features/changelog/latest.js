import { getSource } from "./config.js";
import { getLatestRelease } from "./github.js";
import { parseReleaseBody } from "./parse.js";
import { renderFallback, renderLatest, renderSkeleton } from "./render.js";

async function load(container, source) {
  try {
    const release = await getLatestRelease(source);
    container.innerHTML = renderLatest(release, source, parseReleaseBody(release.body));
  } catch (error) {
    if (error.notFound) container.remove();
    else container.innerHTML = renderFallback(source.links.release, "View the latest release on GitHub");
  }
}

export function mountLatestRelease(container, build) {
  const source = getSource(build);
  if (!container || !source) return container?.remove();

  container.innerHTML = renderSkeleton();

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      load(container, source);
    },
    { rootMargin: "600px 0px" },
  );
  observer.observe(container);
}
