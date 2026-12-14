import { renderMobileMainLinks } from "/js/components/navbar/mobile-navbar/render-mobile-main-links.js";

import { renderMobileSubmenus } from "/js/components/navbar/mobile-navbar/render-mobile-submenus.js";

export function renderMobileMenu() {
  return `

  <div class="mobile-menu">

    <div class="mobile-panels">


      <!-- MAIN PANEL -->

      <div
        class="
          mobile-panel
          mobile-root-panel
         active
          "
        id="main-panel"
      >

        ${renderMobileMainLinks()}
        <div class="theme-switch theme-switch--menu" data-theme-switch="mobileMenu"></div>

      </div>


      <!-- SUBMENUS -->

      ${renderMobileSubmenus()}

    </div>

  </div>

    `;
}
