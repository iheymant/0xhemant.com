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

    return;
  }

  document.body.classList.add("has-update-banner");

  bannerContainer.classList.add('active');

  new ResizeObserver(() => {
    const visible = document.body.classList.contains("has-update-banner");
    document.body.style.setProperty("--navbar-offset", visible ? `${bannerContainer.offsetHeight}px` : "0px");
  }).observe(bannerContainer);

  bannerContainer.innerHTML = renderNavUpdateBanner();

  const closeButton = bannerContainer.querySelector(".site-update-close");

  const banner = closeButton.closest(".nav-updates");

  closeButton.addEventListener("click", () => {
    const updateId = banner.dataset.updateId;

    dismissNavUpdateBanner(updateId);

    banner.classList.add("nav-updates--hidden");

    document.body.classList.remove("has-update-banner");
      document.body.style.removeProperty("--navbar-offset");
  });

  let bannerHidden = false;

  function handleScroll() {
    if (window.scrollY > 400) {
      banner.classList.add("nav-updates--hidden");
      document.body.classList.remove("has-update-banner");
      document.body.style.removeProperty("--navbar-offset");

      window.removeEventListener("scroll", handleScroll);
    }
  }

  window.addEventListener("scroll", handleScroll);
}
