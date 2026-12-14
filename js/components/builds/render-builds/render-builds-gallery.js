export function renderBuildGallery(screenshots) {
  return screenshots
    .map(({ image, width, height, title, description }, index) => `
      <article class="build-screenshot ${index % 2 ? "build-screenshot--reverse" : ""}">
        <div class="build-screenshot-image-wrapper">
          <img class="build-screenshot-image" src="${image}" alt="${title}" width="${width}" height="${height}"
            decoding="async" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}>
        </div>
        <div class="build-screenshot-content">
          <h2 class="build-screenshot-title">${title}</h2>
          <p class="build-screenshot-description">${description}</p>
        </div>
      </article>`)
    .join("");
}
