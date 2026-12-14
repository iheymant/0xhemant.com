import { positionPopup } from "./position.js";

const check = '<svg class="popup-menu-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>';

let closeCurrent;

export function openPopupMenu(anchor, { label, items, selected, onSelect, placement }) {
  const wasOpen = anchor.getAttribute("aria-expanded") === "true";
  closeCurrent?.();
  if (wasOpen) return;

  const menu = document.createElement("div");
  menu.className = "popup-menu";
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", label);
  menu.innerHTML = items
    .map((item) => `
      <button type="button" role="menuitemradio" aria-checked="${item.value === selected}" data-value="${item.value}">
        ${item.icon ?? ""}<span>${item.label}</span>${check}
      </button>`)
    .join("");
  document.body.append(menu);

  positionPopup(menu, anchor, placement);
  anchor.setAttribute("aria-expanded", "true");

  const buttons = [...menu.children];
  const controller = new AbortController();
  const { signal } = controller;

  closeCurrent = () => {
    controller.abort();
    menu.remove();
    anchor.setAttribute("aria-expanded", "false");
    closeCurrent = undefined;
  };

  function dismiss() {
    closeCurrent();
    anchor.focus();
  }

  menu.addEventListener("click", (event) => {
    event.stopPropagation();
    const button = event.target.closest("[data-value]");
    if (!button) return;
    dismiss();
    onSelect(button.dataset.value);
  });

  menu.addEventListener("keydown", (event) => {
    const index = buttons.indexOf(document.activeElement);
    const moves = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: buttons.length - 1 };
    if (event.key in moves) {
      event.preventDefault();
      buttons[(moves[event.key] + buttons.length) % buttons.length].focus();
    }
    if (event.key === "Escape" || event.key === "Tab") {
      event.preventDefault();
      event.stopPropagation();
      dismiss();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!menu.contains(event.target) && !anchor.contains(event.target)) closeCurrent();
  }, { signal });
  window.addEventListener("resize", () => closeCurrent(), { signal });
  window.addEventListener("scroll", () => closeCurrent(), { signal, passive: true });

  (buttons.find((button) => button.dataset.value === selected) ?? buttons[0]).focus();
}
