import { initializeScrollRestore } from "/js/features/scroll/restore.js";
import { initializeReveal } from "/js/features/reveal/reveal.js";
import { initializeScrollToTop } from "/js/components/navbar/behavior/initialize-scroll-to-top.js";
import { initializeNavUpdateBanner } from "/js/components/nav-update-banner/initialize-nav-update-banner.js";

export function initializeLayout() {
  initializeScrollRestore();
  requestAnimationFrame(initializeReveal);
  initializeScrollToTop();
  initializeNavUpdateBanner();
}
