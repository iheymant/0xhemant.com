export const owner = {
  name: "Hemant Kaliyar",
  country: "India",
  email: "hello@0xhemant.com",
};

export const isNoticeReady = Object.values(owner).every(Boolean);

export const notice = {
  id: "notice",
  title: "Legal Notice",
  description: "Who is responsible for this website.",
  updated: "2026-12-13",
  sections: [
    { id: "owner", title: "Responsible for this site", paragraphs: [owner.name, owner.country, `<a href="mailto:${owner.email}">${owner.email}</a>`] },
  ],
};
