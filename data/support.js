export const supportFields = {
  target: { label: "About", type: "build-select", required: true },
  subject: { label: "Subject", type: "text", required: true, limit: 100 },
  happened: { label: "What happened?", type: "textarea", required: true, limit: 800 },
  expected: { label: "What did you expect?", type: "textarea", required: true, limit: 400 },
  steps: { label: "Steps to reproduce", type: "textarea", required: true, limit: 500 },
  details: { label: "Anything else? (optional)", type: "textarea", limit: 500 },
  idea: { label: "Your idea", type: "textarea", required: true, limit: 800 },
  reason: { label: "Why would it help?", type: "textarea", required: true, limit: 400 },
  message: { label: "Message", type: "textarea", required: true, limit: 1200 },
};

export const supportTypes = {
  bug: { label: "Report a bug", fields: ["target", "happened", "expected", "steps", "details"] },
  feature: { label: "Suggest a feature", fields: ["target", "idea", "reason"] },
  personal: { label: "Contact me personally", fields: ["subject", "message"] },
  other: { label: "Something else", fields: ["subject", "message"] },
};
