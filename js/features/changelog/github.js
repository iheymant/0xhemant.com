const cacheTime = 10 * 60 * 1000;
const timeout = 8000;

async function request(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
  if (response.status === 404) throw Object.assign(new Error("Not found"), { notFound: true });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  return response;
}

function readCache(key) {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
}

async function cached(key, load) {
  const hit = readCache(key);
  if (hit && Date.now() - hit.time < cacheTime) return hit.value;

  try {
    const value = await load();
    try {
      sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), value }));
    } catch {}
    return value;
  } catch (error) {
    if (hit && !error.notFound) return hit.value;
    throw error;
  }
}

export function getLatestRelease(source) {
  return cached(`changelog:release:${source.repo}`, async () => {
    const data = await (await request(source.api)).json();
    return { tag: data.tag_name, name: data.name, date: data.published_at, body: data.body ?? "", url: data.html_url };
  });
}

export function getChangelogText(source) {
  return cached(`changelog:file:${source.repo}`, async () => (await request(source.raw)).text());
}
