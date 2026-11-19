import briefing from "./briefing.json";

const content = briefing as Record<string, Record<string, Record<string, string[]>>>;
export function copy(page: string, section: string, role: string): string {
  return (content[page]?.[section]?.[role] ?? [])
    .join(" ")
    .replace(/\*\*/g, "")
    .replace(/\[TBC[^\]]*\]/g, "")
    .replace(/\\/g, "")
    .trim();
}
export function entries(page: string, section: string) {
  return Object.entries(content[page]?.[section] ?? {}).filter(([key]) => !key.includes("TBC"));
}
export const navigation = [
  { name: "Technology", path: "/technology" },
  { name: "Our Machines", path: "/our-machines" },
  { name: "About", path: "/about" },
  { name: "Careers", path: "/careers" },
  { name: "News", path: "/news" },
  { name: "Contact", path: "/contact" },
] as const;
export const machines = [
  {
    name: "SMART",
    phase: "01",
    status: "Operating today",
    purpose: "Proving the physics",
    text: copy("Home", "Our machines", "SMART (CARD)"),
  },
  {
    name: "BRIGHT",
    phase: "02",
    status: "Pilot plant",
    purpose: "Demonstrating the technology",
    text: copy("Home", "Our machines", "BRIGHT (CARD)"),
  },
  {
    name: "eBRIGHT",
    phase: "03",
    status: "Commercial power plant",
    purpose: "Delivering fusion energy",
    text: copy("Home", "Our machines", "EBRIGHT (CARD)"),
  },
];
export const news = [
  {
    title: "Introducing BRIGHT and eBRIGHT, our roadmap to commercial fusion",
    category: "Technology",
    text: "From validating the physics on SMART to demonstrating the technology on BRIGHT and developing commercial fusion power with eBRIGHT.",
  },
  {
    title: "SMART tokamak achieves its first plasma",
    category: "News",
    text: "SMART is already producing plasmas at the University of Seville, providing an experimental platform for negative-triangularity spherical tokamaks.",
  },
  {
    title: "Meet the team: engineers from ITER, Tokamak Energy and more",
    category: "Team",
    text: "Our scientific foundation at the PSFT laboratory meets hands-on engineering experience from fusion programmes worldwide.",
  },
  {
    title: "SMART Fusion Energy is founded as a spin-off of the University of Seville",
    category: "Partnerships",
    text: "Born from the University of Seville’s Plasma Science and Fusion Technology Laboratory, SMART Fusion Energy advances a roadmap to commercial fusion.",
  },
];
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Smart Fusion Energy` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Smart Fusion Energy` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
