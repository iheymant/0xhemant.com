export function initializeLightbox() {
  const images = [...document.querySelectorAll(".build-screenshot-image")];
  if (!images.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Screenshot viewer");
  dialog.innerHTML = `
    <img alt="">
    <div class="lightbox-controls">
      <button type="button" class="btn btn-secondary" data-step="-1">Previous</button>
      <button type="button" class="btn btn-secondary" data-close>Close</button>
      <button type="button" class="btn btn-secondary" data-step="1">Next</button>
    </div>
  `;
  document.body.append(dialog);
  const view = dialog.querySelector("img");
  let current = 0;
  if (images.length < 2) {
    dialog
      .querySelectorAll("[data-step]")
      .forEach((button) => (button.disabled = true));
  }

  function show(index) {
    current = (index + images.length) % images.length;
    view.src = images[current].src;
    view.alt = images[current].alt;
  }

  images.forEach((image, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lightbox-open";
    button.setAttribute("aria-label", `Enlarge: ${image.alt}`);
    image.replaceWith(button);
    button.append(image);
    button.addEventListener("click", () => {
      show(index);
      dialog.showModal();
    });
  });

  dialog.addEventListener("click", (event) => {
    const step = event.target.dataset.step;
    if (step) show(current + Number(step));
    if (event.target === dialog || "close" in event.target.dataset)
      dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
}
