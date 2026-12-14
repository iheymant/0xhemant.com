const targets = ".build-screenshot, .meta-card, .build-archive-card, .legal-document section";

export function initializeReveal() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach(({ target }) => {
        target.classList.remove("reveal-pending");
        observer.unobserve(target);
      });
  });
  document.querySelectorAll(targets).forEach((element) => {
    if (element.getBoundingClientRect().top < innerHeight) return;
    element.classList.add("reveal", "reveal-pending");
    observer.observe(element);
  });
}
