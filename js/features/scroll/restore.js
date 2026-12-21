const maxWait = 1500;
const key = () => `scroll:${location.pathname}${location.search}`;

function save() {
  try {
    sessionStorage.setItem(key(), String(Math.round(scrollY)));
  } catch {}
}

function savedPosition() {
  try {
    return Number(sessionStorage.getItem(key())) || 0;
  } catch {
    return 0;
  }
}

function playFade() {
  document.body.classList.remove("scroll-restored");
  void document.body.offsetWidth;
  document.body.classList.add("scroll-restored");
}

export function initializeScrollRestore() {
  history.scrollRestoration = "manual";

  addEventListener("pagehide", save);
  addEventListener("pageshow", (event) => {
    if (event.persisted) playFade();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") save();
  });

  const navigation = performance.getEntriesByType("navigation")[0];
  const target = savedPosition();
  if (navigation?.type !== "back_forward" || location.hash || !target) return;

  let cancelled = false;
  const cancel = () => (cancelled = true);
  ["wheel", "touchstart", "keydown"].forEach((name) =>
    addEventListener(name, cancel, { once: true, passive: true }),
  );

  const start = performance.now();

  function attempt() {
    if (cancelled) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (max >= target || performance.now() - start > maxWait) {
      scrollTo({ top: Math.min(target, Math.max(max, 0)), behavior: "instant" });
      playFade();
      return;
    }
    requestAnimationFrame(attempt);
  }

  requestAnimationFrame(attempt);
}
