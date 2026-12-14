import { legalPages } from "../legal/index.js";

export const footerData = [
  {
    section: 'Navigation',
    links: [
      {
        name: "Builds",
        url: "/builds/",
        mobileOnly: false,
        deskstopOnly: false,
        external: false
      }
    ]
  },
  {
    section: 'Socials',
    links: [
      {
        name: 'X(formerly Twitter)',
        url: 'https://x.com/0x_hemant',
        external: true,
        icon: {
          type: "image",
          value:
            "/assets/branding/external-brands/Twitter-X.svg",
        },

      },
      {
        name: 'GitHub',
        url: 'https://Github.com/iheymant',
        external: true,
        icon: {
          type: "image",
          value:
            "/assets/branding/external-brands/Github.svg",
        },

      },
      {
        name: 'Instagram',
        url: 'https://Instagram.com/0xhemant',
        external: true,
        icon: {
          type: "image",
          value:
            "/assets/branding/external-brands/instagram-icon.svg",
        },
      }
    ]
  },
  {
    section: "Legal",
    links: [
      { name: "Updates", url: "/updates/", external: false },
      ...legalPages.map(({ id, title }) => ({ name: title, url: `/legal/${id}/`, external: false })),
    ],
  },
]