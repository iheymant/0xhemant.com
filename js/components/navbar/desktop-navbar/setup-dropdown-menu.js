export function setupDropdownMenu() {
  const closeOnScrollDistance = 30;
  let scrollOrigin = 0;

  const siteHeader = document.querySelector(".site-header");

  const triggers = document.querySelectorAll(".dropdown-trigger");

  const megaMenus = document.querySelectorAll(".mega-menu");

  const overlay = document.querySelector(".page-overlay");

  const normalLinks = document.querySelectorAll(".nav-link");

  const headerLogo = document.querySelector(".logo");

  if (!siteHeader || !triggers.length || !megaMenus.length || !overlay) {
    return;
  }

  /* STATE  */

  let closeTimeout = null;

  let currentMenu = null;

  /*  OVERLAY SIZE */

  function updateOverlaySize() {
    const headerHeight = siteHeader.offsetHeight;

    overlay.style.top = `${headerHeight}px`;

    overlay.style.height = `calc(100vh - ${headerHeight}px)`;
  }

  /* REMOVE ACTIVE MENUS */

  function cleanupMenus() {
    megaMenus.forEach((menu) => {
      menu.classList.remove("active");

      menu.classList.remove("closing");
    });
  }

  /*  CLOSE MENUS */

  function closeMenus() {
    clearTimeout(closeTimeout);

    if (!currentMenu) {
      return;
    }

    currentMenu.classList.add("closing");

    siteHeader.classList.add("menu-closing");

    siteHeader.classList.remove("dropdown-active");

    overlay.classList.remove("active");

    closeTimeout = setTimeout(() => {
      currentMenu.classList.remove("active");

      currentMenu.classList.remove("closing");

      siteHeader.classList.remove("menu-closing");

      currentMenu = null;
    }, 350);
  }

  /* OPEN MENU */

  function openMenu(menuId) {
    clearTimeout(closeTimeout);

    scrollOrigin = window.scrollY; 

    const targetMenu = document.querySelector(`#${menuId}`);

    if (!targetMenu) {
      return;
    }

    /* SAME MENU */

    if (currentMenu === targetMenu) {
      currentMenu.classList.remove("closing");

      return;
    }

    /* CLOSE OLD MENU */

    if (currentMenu) {
      currentMenu.classList.remove("active");

      currentMenu.classList.remove("closing");
    }

    /* OPEN NEW */

    currentMenu = targetMenu;

    currentMenu.classList.add("active");

    const barHeight = siteHeader.querySelector(".navbar-content").offsetHeight;
    siteHeader.style.setProperty(
      "--menu-height",
      `${barHeight + targetMenu.offsetHeight + 1}px`,
    );
    siteHeader.classList.remove("menu-closing");
    siteHeader.classList.add("dropdown-active");

    overlay.classList.add("active");

    updateOverlaySize();
  }

  /*  TRIGGER EVENTS */

  const openDelay = 130;
  let openTimer;

  triggers.forEach((trigger) => {
    trigger.addEventListener("pointerenter", () => {
      const menuId = trigger.dataset.menu;
      clearTimeout(openTimer);

      if (siteHeader.classList.contains("dropdown-active")) {
        openMenu(menuId);
        return;
      }

      openTimer = setTimeout(() => openMenu(menuId), openDelay);
    });

    trigger.addEventListener("pointerleave", () => clearTimeout(openTimer));
  });

  /*  NORMAL LINKS */

  normalLinks.forEach((link) => {
    link.addEventListener("pointerenter", () => {
      closeMenus();
    });
  });

  /*  LOGO */

  if (headerLogo) {
    headerLogo.addEventListener("pointerenter", () => {
      closeMenus();
    });
  }

  /* HEADER LEAVE */

  siteHeader.addEventListener("pointerleave", () => {
    closeMenus();
  });

  /*  OVERLAY CLICK  */

  overlay.addEventListener("click", () => {
    closeMenus();
  });

  /* RESIZE */

  window.addEventListener("resize", updateOverlaySize);

  /* CLOSE ON SCROLL */

  window.addEventListener(
    "scroll",
    () => {
      if (!siteHeader.classList.contains("dropdown-active")) return;

      if (Math.abs(window.scrollY - scrollOrigin) > closeOnScrollDistance) {
        closeMenus();
      }
    },
    { passive: true },
  );
}
