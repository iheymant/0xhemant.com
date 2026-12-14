import { renderLayout } from "/js/layout/render-layout.js";
import { initializeLayout } from "/js/layout/initialize-layout.js";
import { renderHero } from "/js/components/home/render-hero.js";
import { renderFeaturedBuild } from "/js/components/home/render-featured-build.js";
import { renderHomeBuildStats } from "/js/components/home/render-home-stats.js";
import { homeSections } from "/data/home.js";

const sections = {
  hero: { render: renderHero, container: ".home-hero-content-container" },
  featured: { render: renderFeaturedBuild, container: ".home-hero-right" },
  stats: { render: renderHomeBuildStats, container: ".stat-cards-container" },
};

renderLayout();
initializeLayout();

Object.entries(sections).forEach(([id, { render, container }]) => {
  if (homeSections.includes(id)) render();
  else document.querySelector(container)?.remove();
});
