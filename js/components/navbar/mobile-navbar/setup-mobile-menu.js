const submenuSections = ["builds"];
import { setActiveLink } from "/js/components/navbar/utils/set-active-link.js";

export function setupMobileMenu() {
  const hamMenu = document.querySelector(".ham-menu");

  const mobileMenu = document.querySelector(".mobile-menu");

  const panels = document.querySelectorAll(".mobile-panel");

  const submenuTriggers = document.querySelectorAll(".submenu-trigger");

  const backButtons = document.querySelectorAll(".back-button");

  const mainPanel = document.querySelector("#main-panel");

  const siteHeader = document.querySelector(".site-header");

  const navBrand = document.querySelector(".navbar-brand");

  if (!hamMenu || !mobileMenu || !mainPanel) {
    return;
  }

  hamMenu.setAttribute("aria-label", "Menu");
  hamMenu.setAttribute("aria-expanded", "false");
  mobileMenu.inert = true;

  function setMenuState(isOpen) {
    hamMenu.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.inert = !isOpen;
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    document.querySelectorAll("main, #footer, .nav-update-banner").forEach((element) => {
      element.inert = isOpen;
    });
  }

  function updatePanelAccess() {
    panels.forEach((panel) => {
      panel.inert = panel !== panelStack[panelStack.length - 1];
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !mobileMenu.classList.contains("active")) return;
    closeMenu();
    hamMenu.focus();
  });

  /* PANEL STACK */

  const panelStack = [mainPanel];

  /* RESET PANELS */

  function resetPanels() {
    panels.forEach((panel) => {
      panel.classList.remove("active", "panel-behind");
    });
    mainPanel.classList.add("active");
    panelStack.length = 0;
    panelStack.push(mainPanel);
    delete mobileMenu.dataset.depth;
    updatePanelAccess();
  }

  /* OPEN MENU */

  function openMenu() {
    mobileMenu.classList.add("active");
    setMenuState(true);
    hamMenu.classList.add("active");
    document.body.classList.add("mobile-menu-open");
    siteHeader.classList.remove("scrolled");
    navBrand.style.visibility = 'hidden';


    resetPanels();

    const currentSection = getCurrentSection();

    setActiveLink();

    if (submenuSections.includes(currentSection)) {
      const targetPanel = document.querySelector(
        `#${currentSection}-menu-panel`,
      );

      if (targetPanel) {
        openPanel(`${currentSection}-menu-panel`);
      }
    }
  }

  /* CLOSE MENU  */

  function closeMenu() {
    mobileMenu.classList.remove("active");
    setMenuState(false);

    hamMenu.classList.remove("active");

    document.body.classList.remove("mobile-menu-open");

    siteHeader.classList.add('scrolled');

    navBrand.style.visibility = 'visible';

    resetPanels();
  }

  /* helper */

  function getCurrentSection() {
    const path = window.location.pathname;

    const section = path.split("/")[1];

    return section || null;
  }

  /* OPEN PANEL */

  function openPanel(panelId) {
    const currentPanel = panelStack[panelStack.length - 1];
    const targetPanel = document.querySelector(`#${panelId}`);

    if (!targetPanel) return;

    currentPanel.classList.add("panel-behind");
    targetPanel.classList.add("active");

    //  Set depth on the container

    panelStack.push(targetPanel);
    updatePanelAccess();
    mobileMenu.dataset.depth = panelStack.length; // depth 1, 2, 3...
  }

  /*  GO BACK */

  function goBack() {
    if (panelStack.length <= 1) {
      return;
    }

    const currentPanel = panelStack.pop();

    currentPanel.classList.remove("active");

    panels.forEach((panel) => {
      panel.classList.remove("panel-behind");
    });

    const previousPanel = panelStack[panelStack.length - 1];
    updatePanelAccess();

    if (panelStack.length > 1) {
      previousPanel.classList.add("panel-behind");
    }

    mobileMenu.dataset.depth = panelStack.length - 1;

    if (panelStack.length === 1) {
      delete mobileMenu.dataset.depth;
    }
  }

  /* HAMBURGER*/

  hamMenu.addEventListener("click", () => {
    if (mobileMenu.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  /* SUBMENU TRIGGERS */

  submenuTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.dataset.panel;

      openPanel(panelId);
    });
  });

  /*  BACK BUTTONS */

  backButtons.forEach((button) => {
    button.addEventListener("click", goBack);
  });

  /* RESIZE CLEANUP */

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && mobileMenu.classList.contains("active")) {
      closeMenu();
    }
  });
}
