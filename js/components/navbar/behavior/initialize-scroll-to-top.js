const interactive = "a, button, input, select, .nav-links, .mega-menu, .mobile-menu, .theme-switch";

export function initializeScrollToTop() {
  const navbar = document.querySelector(".navbar-content");

  if (!navbar) return;

  navbar.addEventListener("click", (event) => {
    if (event.target.closest(interactive)) return;

    if (window.scrollY < 200) return;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
