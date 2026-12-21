import { voicekeepContents } from "./content.js";
import { voicekeepScreenshots } from "./screenshots.js";
import { voicekeepPrivacyContent } from "./privacy.js";

export const voicekeep = {
  id: "voicekeep",
  supportEmail: "voicekeep@0xhemant.com",
  name: "VoiceKeep",
  tagline: "Realtime meeting memory system.",
  status: "Live",
  visibility: "public",
  priority: 1,
  featured: false,
  category: ["productivity", "browser-extension"],
  type: "extension",
  repo: "iheymant/voicekeep-extension",
  changelogSource: { branch: "main", file: "CHANGELOG.md" },
  highlights: [
    "Never lose meeting context",
    "Instant downloadable transcripts",
    "Privacy first",
  ],
  description:
    "Capture and save live meeting captions from Online Meetings with speaker tracking and conversational flow.",
  resourceLinks: [
    {
      id: "install",
      label: "Install via Chrome Store",
      href: "https://chromewebstore.google.com/detail/voicekeep-beta-capture-an/dpoolddiohjpckolfhkjkoohpfadmjan",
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
      href: "/builds/voicekeep/privacy",
      external: false,
      mobileOnly: false,
      desktopOnly: false,
      visible: true,
      icon: {
        type: "svg",
        value: "moveUpRightArrow",
      },
      order: 3,
    },
    {
      id: "repo",
      label: "View GitHub repo",
      href: "https://github.com/iheymant/voiceKeep-extension",
      external: true,
      mobileOnly: false,
      desktopOnly: false,
      visible: true,
      icon: {
        type: "image",
        value: "/assets/branding/external-brands/Github.svg",
      },
      order: 2,
    },
  ],
  seo: {
    title: "Voice Keep - Beta | 0xhemant",

    description:
      "VoiceKeep captures live meeting captions and turns them into readable, downloadable transcripts with speaker tracking and local session history.",

    keywords: ["meeting", "transcript", "memory", "voice"],
  },
  version: "0.2.0 [Beta]",
  stack: ["html", "javascript", "css", "Chrome-Extension-Api"],
  launchedDate: "2026-06-14",
  lastUpdatedDate: "2026-12-08",
  thumbnail: "/assets/builds/images/voicekeep/logo.png",

  logo: "/assets/builds/images/voicekeep/logo.png",
  pages: {
    overview: "/builds/voicekeep/",

    privacy: "/builds/voicekeep/privacy/",
  },
  sections: voicekeepContents["voicekeep"].sections,
  screenshots: voicekeepScreenshots,
  privacy: voicekeepPrivacyContent,
};
