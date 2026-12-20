import { PORTFOLIO_DATA, type Project } from "./portfolioData";

/** The resume projects, highlighted first and in this order. */
export const FEATURED = ["vesperyn", "corvexa", "softlligence-cloud", "kia-bangladesh", "femur-physio"];

/** Everything else, strongest first. */
const MORE = [
  "shorborno-cloud",
  "playpen-school",
  "lucy-ai-assistant",
  "mango-ev",
  "neptune-shorts",
  "dhaka-road-network",
  "handtrack-studio",
  "uni-admission-portal",
  "focusflow-app",
  "acumens-media",
];

export const NAMES: Record<string, string> = {
  vesperyn: "Vesperyn",
  corvexa: "Corvexa",
  "softlligence-cloud": "Softlligence Cloud",
  "kia-bangladesh": "KIA Bangladesh",
  "femur-physio": "Femur Physio",
  "shorborno-cloud": "Shorborno Cloud",
  "playpen-school": "Playpen School website",
  "mango-ev": "Mango Electric Vehicle website",
  "focusflow-app": "FocusFlow",
  "handtrack-studio": "HandTrack Studio",
  "lucy-ai-assistant": "Lucy",
  "uni-admission-portal": "University admission portal",
  "neptune-shorts": "Neptune Shorts",
  "dhaka-road-network": "Dhaka Road Network",
  "acumens-media": "AcuMens Media",
};

/** Real captures of the running products, never mock-ups. */
export const SHOTS: Record<string, { src: string; label: string }[]> = {
  vesperyn: [
    { src: "/projects/vesperyn-1.png", label: "Overview" },
    { src: "/projects/vesperyn-2.png", label: "Investigation" },
    { src: "/projects/vesperyn-3.png", label: "Service topology" },
  ],
  corvexa: [
    { src: "/projects/corvexa-1.png", label: "Overview" },
    { src: "/projects/corvexa-2.png", label: "Graph explorer" },
    { src: "/projects/corvexa-3.png", label: "Investigation" },
  ],
  "softlligence-cloud": [{ src: "/projects/softlligence-1.webp", label: "Steel mill overview" }],
  "kia-bangladesh": [
    { src: "/projects/kia-1.webp", label: "Home page" },
  ],
  "femur-physio": [{ src: "/projects/femur-1.webp", label: "Home page" }],
};

const byId = (ids: string[]) =>
  ids
    .map((id) => PORTFOLIO_DATA.projects.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));

export const featuredProjects = byId(FEATURED);
export const moreProjects = byId(MORE);

/** A link only counts if it points at something specific, not a profile root. */
export const isSpecific = (url?: string) => {
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.hostname !== "github.com" || u.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return false;
  }
};
