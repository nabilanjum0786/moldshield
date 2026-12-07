// Before/after photos — AI-generated illustrations, honestly labeled.
// One per pillar (keyed by pillar slug). Used by the pillar template
// (app/services/[service]/page.tsx) and the town-service template
// (app/[state]/[city]/[page]/page.tsx), shown right after the hero.
export const PILLAR_IMAGES: Record<string, { src: string; alt: string }> = {
  "attic-mold-removal": {
    src: "/images/before-after/attic-before-after.webp",
    alt: "AI-generated illustration of attic mold remediation, before and after: mold-stained rafters and sagging insulation on the left, clean wood and fresh insulation on the right.",
  },
  "crawl-space-mold-remediation": {
    src: "/images/before-after/crawlspace-before-after.webp",
    alt: "AI-generated illustration of crawl space mold remediation, before and after: moldy floor joists and torn insulation on the left, clean encapsulated crawl space with vapor barrier and dehumidifier on the right.",
  },
  "basement-mold-removal": {
    src: "/images/before-after/basement-before-after.webp",
    alt: "AI-generated illustration of basement mold remediation, before and after: black mold on concrete block walls and a wet floor on the left, clean dry walls and floor on the right.",
  },
  "black-mold-removal": {
    src: "/images/before-after/blackmold-before-after.webp",
    alt: "AI-generated illustration of black mold remediation, before and after: dark mold patches across drywall on the left, clean freshly painted wall on the right.",
  },
  "mold-inspection-testing": {
    src: "/images/before-after/inspection-before-after.webp",
    alt: "AI-generated illustration of mold inspection and testing, before and after: moisture meter showing a high reading on a moldy peeling wall on the left, low reading on a clean dry wall on the right.",
  },
  "emergency-mold-removal": {
    src: "/images/before-after/emergency-before-after.webp",
    alt: "AI-generated illustration of emergency mold remediation after a burst pipe, before and after: flooded room with standing water on the left, dry restored room with a dehumidifier on the right.",
  },
  "mold-removal-cost": {
    src: "/images/before-after/cost-before-after.webp",
    alt: "AI-generated illustration of a whole-house mold remediation, before and after: mold-stained living room on the left, bright renovated living room on the right.",
  },
};
