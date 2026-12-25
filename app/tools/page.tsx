import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/icons";

export const metadata: Metadata = {
  title: `Mold Tools`,
  description:
    "Interactive mold tools: moisture detective, quote checker, landlord letter generator, insurance checker, mold identifier, and flood recovery planner.",
  alternates: { canonical: `${siteConfig.siteUrl}/tools/` },
};

type Tool = {
  name: string;
  href: string;
  icon: IconName;
  blurb: string;
  tag: string;
};

const TOOLS: Tool[] = [
  {
    name: "Moisture Detective",
    href: "/tools/moisture-detective/",
    icon: "home",
    blurb:
      "Tap the problem room, answer a few questions: get the likely moisture sources to investigate, in the order worth checking.",
    tag: "Find the source",
  },
  {
    name: "Landlord Mold Complaint Letter Generator",
    href: "/tools/landlord-letter/",
    icon: "shield",
    blurb:
      "Answer a few questions, get a formal demand letter citing Ohio landlord law, ready to print or copy.",
    tag: "For renters",
  },
  {
    name: "Insurance Coverage Checker",
    href: "/tools/insurance-checker/",
    icon: "check",
    blurb:
      "Three questions about what happened: an honest read on whether your mold claim is likely covered.",
    tag: "Claims",
  },
  {
    name: "Visual Mold Identifier",
    href: "/tools/mold-identifier/",
    icon: "home",
    blurb:
      "Describe what you're seeing. We'll tell you what it's most consistent with, and what to do next.",
    tag: "Identify",
  },
  {
    name: "14-Day Flood Recovery Planner",
    href: "/tools/flood-planner/",
    icon: "clock",
    blurb:
      "Pick your water-event date, get a day-by-day action plan anchored on the EPA 24–48h rule.",
    tag: "Emergencies",
  },
  {
    name: "Pro Interview Kit",
    href: "/tools/interview-kit/",
    icon: "pin",
    blurb:
      "The 10 questions to ask before hiring any mold remediator (printable, so no smooth talker slips past).",
    tag: "Printable",
  },
  {
    name: "Remediation Quote Checker",
    href: "/tools/quote-checker/",
    icon: "check",
    blurb:
      "Paste a remediation quote: get plain-English flags for missing containment, no clearance testing, flat pricing, and pressure tactics.",
    tag: "Hiring help",
  },
  {
    name: "7-Day Humidity Log",
    href: "/tools/humidity-log/",
    icon: "arrow",
    blurb:
      "Track your home's humidity for a week with a $15 meter, the cheapest early-warning system there is.",
    tag: "Printable",
  },
  {
    name: "Dew-Point Interpreter",
    href: "/tools/dew-point/",
    icon: "home",
    blurb:
      "Enter a temperature and humidity reading: see exactly which surfaces will sweat, and your EPA humidity band.",
    tag: "Condensation",
  },
  {
    name: "Mold Removal Cost Calculator",
    href: "/tools/mold-cost-calculator/",
    icon: "check",
    blurb:
      "Pick the room and how bad it looks, and get a ballpark remediation cost from published 2026 national ranges.",
    tag: "Pricing",
  },
];

export default function ToolsHubPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Tools" }]}
      />
      <section className="block" aria-labelledby="tools-h">
        <div className="wrap" style={{ maxWidth: 980 }}>
          <p className="eyebrow">Tools</p>
          <h1 id="tools-h" style={{ marginBottom: 8 }}>
            Mold Tools
          </h1>
          <p
            className="speakable"
            style={{ maxWidth: 660, color: "var(--muted)", fontSize: 17 }}
          >
            Ten tools built from EPA guidance and real Ohio law. No signup required. Use them, share them, print them.
          </p>

          {/* Before/after image: AI illustration, honestly labeled */}
          <figure style={{ margin: "28px 0 0" }}>
            <div
              style={{
                position: "relative",
                borderRadius: "var(--radius)",
                overflow: "hidden",
              }}
            >
              <img
                src="/images/hubs/tools-before-after.webp"
                alt="AI-generated illustration of mold inspection tools, before and after: a moisture meter and unchecked checklist beside a moldy wall on the left, the same tools beside a clean dry wall with a checked checklist on the right."
                width={1920}
                height={1280}
                loading="lazy"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <span className="ba-tag before">BEFORE</span>
              <span className="ba-tag after">AFTER</span>
            </div>
            <p className="src-note" style={{ marginTop: 10 }}>
              AI-generated illustration of mold inspection tools, before and
              after. Illustrative image, not a photo of a real job.
            </p>
          </figure>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 16,
              marginTop: 28,
            }}
          >
            {TOOLS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="card"
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: "var(--brand-dark, #0B2B26)",
                      color: "#fff",
                    }}
                  >
                    <Icon name={t.icon} />
                  </span>
                  <span
                    className="pill"
                    style={{ fontSize: 12 }}
                  >
                    {t.tag}
                  </span>
                </div>
                <strong style={{ fontSize: 17 }}>{t.name}</strong>
                <span style={{ fontSize: 14.5, color: "var(--muted)" }}>
                  {t.blurb}
                </span>
                <span
                  className="more"
                  style={{ marginTop: "auto", paddingTop: 8 }}
                >
                  Use this tool
                  <Icon name="arrow" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqSection heading="Mold Tools: FAQ" items={[{ q: "Do the tools need a signup?", aHtml: "No. The calculators, checklist and guides on this site run without an account. A professional inspection and remediation work are paid services." },{ q: "Do the tools store my answers?", aHtml: "The interactive tools run in your browser. Your answers never leave your device unless you choose to share them." },{ q: "How do I book a professional inspection?", aHtml: "Call the number on this page. A certified local specialist confirms the inspection fee and scope before the visit, then gives you written findings and a quote." }]} />
      <CtaBand
        title="Tools tell you what's wrong. A local specialist fixes it."
        sub="Inspection, transparent pricing, photo-documented work, when you're ready for the human part."
      />
    </>
  );
}
