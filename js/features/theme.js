import { themes } from "/data/themes.js";
import { openPopupMenu } from "/js/components/shared/popup-menu/popup-menu.js";

import { themeControl } from "/data/theme-control.js";

const icon = (paths) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const icons = {
  monitor: icon('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  sun: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'),
  moon: icon('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>'),
  palette: icon('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>'),
};

const options = Object.fromEntries(
  [{ id: "system", name: "System", icon: "monitor" }, ...themes].map((theme) => [
    theme.id,
    { name: theme.name, icon: icons[theme.icon] ?? icons.palette },
  ]),
);
const modes = Object.keys(options);
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getSavedMode() {
  try {
    const saved = localStorage.getItem("theme");
    return modes.includes(saved) ? saved : "system";
  } catch {
    return "system";
  }
}

let currentMode = getSavedMode();

export function applyTheme() {
  const system = darkQuery.matches ? "dark" : "light";
  const visitorTheme = currentMode === "system" ? system : currentMode;
  const theme = document.body.dataset.forcedTheme ?? visitorTheme;
  document.documentElement.dataset.theme = theme;
  const background = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background);
  document.querySelectorAll("[data-theme-switch]").forEach(renderThemeButton);
}

function renderThemeButton(container) {
  if (themeControl[container.dataset.themeSwitch] === false) {
    container.remove();
    return;
  }
  const { name, icon: modeIcon } = options[currentMode];
  if (!container.childElementCount) {
    container.innerHTML = '<button type="button" data-theme-open aria-haspopup="menu" aria-expanded="false"></button>';
  }
  const button = container.firstElementChild;
  button.innerHTML = modeIcon;
  button.title = `Theme: ${name}`;
  button.setAttribute("aria-label", `Theme: ${name}`);
}

function setMode(mode) {
  currentMode = mode;
  try {
    localStorage.setItem("theme", mode);
  } catch {}
  applyTheme();
}

function openThemeMenu(anchor) {
  openPopupMenu(anchor, {
    label: "Theme",
    items: modes.map((mode) => ({ value: mode, label: options[mode].name, icon: options[mode].icon })),
    selected: currentMode,
    placement: anchor.parentElement.dataset.placement || themeControl.menuPlacement,
    onSelect: setMode,
  });
}

function addFloatingSwitch() {
  if (!themeControl.floating) return;
  const container = document.createElement("div");
  container.className = `theme-switch theme-switch--floating theme-switch--${themeControl.floating}`;
  container.dataset.themeSwitch = "floating";
  document.body.append(container);
}

export function initializeTheme() {
  addFloatingSwitch();
  applyTheme();
  darkQuery.addEventListener("change", applyTheme);
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-theme-open]");
    if (button) openThemeMenu(button);
  });
}
