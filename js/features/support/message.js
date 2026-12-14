import { supportFields, supportTypes } from "/data/support.js";
import { supportSettings } from "/data/site.js";
import { getBuild } from "/js/features/builds.js";

function getRecipient(type, target, build) {
  if (build?.supportEmail) return build.supportEmail;
  if (target === "website" && supportSettings.websiteEmail) return supportSettings.websiteEmail;
  return supportSettings.typeEmails[type] || supportSettings.email;
}

export function createMessage(type, form) {
  const values = Object.fromEntries(new FormData(form));
  const build = getBuild(values.target);
  const lines = supportTypes[type].fields
    .filter((name) => name !== "target" && name !== "subject" && values[name])
    .map((name) => `${supportFields[name].label}\n${values[name]}`);
  if (values.technical) {
    lines.push([
      "Technical details",
      `Browser and OS: ${navigator.userAgent}`,
      `Screen: ${screen.width}×${screen.height}`,
      `Theme: ${document.documentElement.dataset.theme}`,
      `Page: ${location.href}`,
      build?.version ? `Version: ${build.version}` : "",
    ].filter(Boolean).join("\n"));
  }
  const target = values.target ? build?.name ?? "Website" : "";
  return {
    to: getRecipient(type, values.target, build),
    subject: [target, values.subject || supportTypes[type].label].filter(Boolean).join(": "),
    body: lines.join("\n\n"),
  };
}
