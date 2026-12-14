import { tracekeepContents } from "./content.js";
import { tracekeepScreenshots } from "./screenshots.js";
import { tracekeepPrivacyContent } from "./privacy.js";

export const tracekeep = {
  id: "tracekeep",
  supportEmail: "TraceKeep@0xhemant.com",
  name: "TraceKeep - who unfollowed me?",
  tagline: "Track Instagram changes over time.",
  status: "Live",
  visibility: "public",
  priority: 2,
  featured: true,
  category: ["social-media", "browser-extension"],
  type: "extension",
  highlights: [
    "Get to know who unfollowed you",
    "Keep local change history",
    "Controlled synchronization",
  ],
  description:
    "Track Instagram profile, follower, and following changes over time with local history and controlled synchronization.",
  resourceLinks: [
    {
      id: "install",
      label: "Install via Chrome Store",
      href: "https://chromewebstore.google.com/detail/tracekeep-beta-who-unfoll/kmmimdcdnmaghjkhcnmjacfmnojcdjbc",
      external: true,
      mobileOnly: false,
      desktopOnly: false,
      visible: true,
      icon: {
        type: "image",
        value:
          "/assets/branding/external-brands/Google_Chrome_Web_Store_icon.svg",
      },
      order: 1,
    },
    {
      id: "privacy",
      label: "View Privacy Policy",
      href: "/builds/tracekeep/privacy/",
      external: false,
      mobileOnly: false,
      desktopOnly: false,
      visible: true,
      icon: {
        type: "svg",
        value: "moveUpRightArrow",
      },
      order: 2,
    },
  ],
  seo: {
    title: "TraceKeep - Beta | 0xhemant",
    description: "TraceKeep helps you track Instagram profile, follower, and following changes over time with local history and controlled synchronization.",
    keywords: [
      "instagram",
      "followers",
      "following",
      "profile changes",
      "tracking",
      "history",
    ],
  },
  version: "0.3.0 [Beta]",
  stack: ["javascript", "react", "css", "Chrome-Extension-Api"],
  launchedDate: "2026-08-17",
  lastUpdatedDate: "2026-12-05",
  thumbnail: "/assets/builds/images/tracekeep/logo-new.png",
  logo: "/assets/builds/images/tracekeep/logo-new.png",
  pages: {
    overview: "/builds/tracekeep/",
    privacy: "/builds/tracekeep/privacy/",
  },
  sections: tracekeepContents["tracekeep"].sections,
  screenshots: tracekeepScreenshots,
  privacy: tracekeepPrivacyContent,
};
