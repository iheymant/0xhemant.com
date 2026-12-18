import { dismissNavUpdateBanner } from "/js/components/nav-update-banner/dismiss-nav-update-banner.js";
import { renderNavUpdateBanner } from "/js/components/nav-update-banner/render-nav-update-banner.js";
import { shouldRenderNavUpdateBanner } from "/js/components/nav-update-banner/should-render-nav-update-banner.js";

export function initializeNavUpdateBanner() {
  const bannerContainer = document.querySelector(".nav-update-banner");

  if (!bannerContainer) {
    return;
  }

  if (!shouldRenderNavUpdateBanner()) {
    document.body.classList.remove("has-update-banner");
    document.body.style.removeProperty("--navbar-offset");
    document.body.style.removeProperty("--header-top");

    return;
  }

  document.body.classList.add("has-update-banner");

  bannerContainer.classList.add("active");

  function updateHeaderTop() {
    const bannerHeight = document.body.classList.contains("has-update-banner")
      ? bannerContainer.offsetHeight
      : 0;
    const top = Math.min(
      bannerHeight,
      Math.max(0, bannerHeight - window.scrollY),
    );
    document.body.style.setProperty("--navbar-offset", `${bannerHeight}px`);
    document.body.style.setProperty("--header-top", `${top}px`);
  }

  new ResizeObserver(updateHeaderTop).observe(bannerContainer);

  bannerContainer.innerHTML = renderNavUpdateBanner();

  const closeButton = bannerContainer.querySelector(".site-update-close");

  const banner = closeButton.closest(".nav-updates");

  closeButton.addEventListener("click", () => {
    const updateId = banner.dataset.updateId;

    dismissNavUpdateBanner(updateId);

    banner.classList.add("nav-updates--hidden");

    document.body.classList.remove("has-update-banner");
    document.body.style.removeProperty("--navbar-offset");
    document.body.style.removeProperty("--header-top");
  });

  let scrollFrame;
  window.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(updateHeaderTop);
    },
    { passive: true },
  );
}
