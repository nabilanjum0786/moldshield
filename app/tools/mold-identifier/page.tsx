import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { VisualIdentifier } from "@/components/VisualIdentifier";

export const metadata: Metadata = {
  title: `What Does Black Mold Look Like?`,
  description:
    "Guided tool: describe what you're seeing and find out what it's most consistent with: black mold, mildew, efflorescence, soot, or wood rot.",
  alternates: { canonical: `${siteConfig.siteUrl}/tools/mold-identifier/` },
};

export default function MoldIdentifierPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools/" },
          { name: "Visual Mold Identifier" },
        ]}
      />
      <section className="block" aria-labelledby="vi-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="eyebrow">Tool · Identify</p>
          <h1 id="vi-h" style={{ marginBottom: 8 }}>
            What Am I Looking At?
          </h1>
          <p
            className="speakable"
            style={{ maxWidth: 660, color: "var(--muted)", fontSize: 17 }}
          >
            Not everything dark and fuzzy is black mold, it could be mildew,
            mineral deposits, or soot. Answer five questions and we&apos;ll
            narrow it down honestly.
          </p>
          <div style={{ marginTop: 24 }}>
            <VisualIdentifier />
          </div>
        </div>
      </section>
      <FaqSection heading="Mold Identifier: FAQ" items={[{ q: "Can I identify mold by color?", aHtml: "Color alone does not identify mold species. Only lab testing confirms type, and removal method rarely depends on it." },{ q: "Is black mold always toxic?", aHtml: "No. Several molds are dark. Health risk depends on exposure and the person, not color alone." },{ q: "What does the self-inspection checklist cover?", aHtml: "The checklist is a room-by-room guide you do yourself, built from EPA guidance. A professional inspection by a certified local specialist is a separate, paid service." }]} />
      <CtaBand
        title="Still not sure? That's what inspections are for."
        sub="Certified testing is the only way to confirm mold type, and a professional inspection confirms it."
      />
    </>
  );
}
