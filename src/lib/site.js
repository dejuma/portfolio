export const site = {
  name: "Oluwadunsin Olesin",
  url: "https://olesin.me",
  email: "info@olesin.me",
  title: "Oluwadunsin Olesin | Solutions Architect",
  description:
    "Solutions architect with a background in software engineering, data and test. A short CV, plus notes on what I'm learning.",
};

// Wording follows the CV. Update both together.
// `starts` lists the disciplines first practised in that job, in the order the
// career diagram draws them, left to right. Each one should also appear in the job's text.
export const experience = [
  {
    role: "Solutions Architect",
    org: "Thales",
    dates: "Sep 2024 – Present",
    text: "Solutions architecture for large-scale defence programmes in secure, regulated environments. I lead client discovery workshops and turn ambiguous needs into technical specifications.",
  },
  {
    role: "Software Engineer, Graduate Scheme",
    org: "Thales",
    dates: "Sep 2021 – Aug 2024",
    starts: ["Software", "Systems", "DevOps", "Product ownership", "Data analysis"],
    text: "Rotated through software and systems engineering, DevOps and test, then product ownership and data analysis for an organisation-wide skills dashboard.",
  },
  {
    role: "Test Analyst",
    org: "TySy Managed Services EMEA",
    dates: "Apr 2021 – Sep 2021",
    starts: ["Test"],
    text: "Test strategies and end-to-end test cases for in-house applications, IVR and telephony systems. Acted as test lead.",
  },
];

export const education = [
  { school: "Cranfield University", course: "Engineering Business Management", dates: "2021 – 2023" },
  { school: "Bournemouth University", course: "BSc Software Engineering", dates: "2015 – 2019" },
];

export const projects = [
  {
    name: "wiki-live",
    status: "In progress",
    text: "A project for learning how to pull live data from Wikipedia.",
  },
];
