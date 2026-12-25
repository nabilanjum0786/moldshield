// ─────────────────────────────────────────────────────────────
// SITE CONFIG, every brand/identity value lives here.
// Change these when the domain is purchased and branding is finalized,
// then redeploy. Nothing else needs editing.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
 // BRAND FINALIZED 2026-12-06 (nabil): MoldMelt, domain moldmelt.com
 brandName: "MoldMelt",
 tagline: "Mold Remediation in Dayton, Ohio",

 // PHONE STRATEGY (nabil 2026-10-06): ONE site-wide number for the entire
 // site, no per-page dynamic numbers. Call attribution happens in the
 // Lead Smart console/dashboard, not via per-page numbers.
 // PLACEHOLDER number, swap with the real Lead Smart number once the
 // affiliate account is approved. One variable, whole site updates.
 phoneDisplay: "(800) 555-0199",
 phoneHref: "tel:+18005550199",

 // Updated automatically when the real domain is attached.
 // Until then the Vercel preview URL is used and the site stays noindexed.
 siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://mold-site.vercel.app",

 // KEEP TRUE until the purchased domain is attached. Prevents the preview
 // URL from getting indexed and splitting authority later.
 noindexPreview: true,

 // PLACEHOLDER email, not published in schema. Swap here when a real inbox exists.
 email: "hello@example.com",

 // 24/7 NOT confirmed by nabil (pending 2026-12-25), no hours claim until confirmed.
 hours: "Call to book an inspection",
} as const;

export const services = [
 {
 slug: "attic-mold-removal",
 name: "Attic Mold Removal",
 shortName: "Attic Mold",
 blurb:
 "Mold in the attic from roof leaks, ice dams, and poor ventilation: removed with HEPA-filtered equipment and treated so it doesn't return.",
 },
 {
 slug: "crawl-space-mold-remediation",
 name: "Crawl Space Mold Remediation",
 shortName: "Crawl Space Mold",
 blurb:
 "Damp crawl spaces are mold factories. Remediation removes the mold, then the moisture gets fixed: encapsulation, drainage, and dehumidification.",
 },
 {
 slug: "basement-mold-removal",
 name: "Basement Mold Removal",
 shortName: "Basement Mold",
 blurb:
 "Foundation seepage, flooding, and high humidity feed basement mold. Full remediation plus moisture control to keep it gone.",
 },
 {
 slug: "black-mold-removal",
 name: "Black Mold Removal",
 shortName: "Black Mold",
 blurb:
 "Stachybotrys chartarum, the mold behind the health scares. Containment, negative-air pressure, and verified clearance.",
 },
 {
 slug: "mold-inspection-testing",
 name: "Mold Inspection & Testing",
 shortName: "Mold Inspection",
 blurb:
 "Not sure it's mold? Inspection with moisture mapping, air and surface sampling, and a written remediation protocol.",
 },
 {
 slug: "emergency-mold-removal",
 name: "Emergency Mold Removal",
 shortName: "Emergency Mold",
 blurb:
 "Burst pipe, flooding, or sewage backup with mold spreading fast: containment and remediation for water-damaged areas where mold is taking hold.",
 },
 {
 slug: "mold-removal-cost",
 name: "Mold Removal Cost",
 shortName: "Removal Cost",
 blurb:
 "What mold remediation actually costs by room, size, and severity: published 2026 national ranges, plus an inspection for your exact written quote.",
 },
] as const;

export type ServiceSlug = (typeof services)[number]["slug"];
