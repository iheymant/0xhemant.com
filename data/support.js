export const supportFields = {
  target: {
    label: "What is this about?",
    type: "build-select",
    required: true,
  },
  subject: {
    label: "Subject",
    type: "text",
    required: true,
    limit: 100,
    placeholder: "A short summary",
  },
  happened: {
    label: "What happened?",
    type: "textarea",
    required: true,
    limit: 800,
    placeholder: "Tell me what you saw, in your own words.",
  },
  expected: {
    label: "What did you expect instead?",
    type: "textarea",
    required: true,
    limit: 400,
    placeholder: "What should have happened?",
  },
  steps: {
    label: "What were you doing when it happened?",
    type: "textarea",
    required: true,
    limit: 500,
    placeholder: "For example: opened a meeting, clicked Start, then…",
  },
  details: {
    label: "Anything else? (optional)",
    type: "textarea",
    limit: 500,
    placeholder: "Links, screenshots, versions, anything that helps.",
  },
  idea: {
    label: "What's your idea?",
    type: "textarea",
    required: true,
    limit: 800,
    placeholder: "Describe it as simply as you can.",
  },
  reason: {
    label: "How would it help?",
    type: "textarea",
    required: true,
    limit: 400,
    placeholder: "Who would use it, and what would it make easier?",
  },
  message: {
    label: "Your message",
    type: "textarea",
    required: true,
    limit: 1200,
    placeholder: "Write whatever is on your mind.",
  },
};

export const supportTypes = {
  bug: {
    label: "Report a bug",
    hint: "Something broke or isn't working right.",
    icon: "bug",
    fields: ["target", "happened", "expected", "steps", "details"],
  },
  feature: {
    label: "Suggest a feature",
    hint: "An idea that would make a build better.",
    icon: "spark",
    fields: ["target", "idea", "reason"],
  },
  personal: {
    label: "Write to me directly",
    hint: "A personal note, feedback or a collaboration idea.",
    icon: "mail",
    fields: ["subject", "message"],
  },
  other: {
    label: "Ask a question",
    hint: "How something works, or anything else about my builds.",
    icon: "dots",
    fields: ["subject", "message"],
  },
};
