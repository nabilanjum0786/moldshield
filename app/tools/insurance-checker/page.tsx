import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { InsuranceChecker } from "@/components/InsuranceChecker";

export const metadata: Metadata = {
  title: `Will Insurance Cover Mold Remediation?`,
  description:
    "3-question checker: find out if your homeowners insurance likely covers mold remediation: burst pipes, storms, floods, and slow leaks explained honestly.",
  alternates: { canonical: `${siteConfig.siteUrl}/tools/insurance-checker/` },
};

export default function InsuranceCheckerPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools/" },
          { name: "Insurance Coverage Checker" },
        ]}
      />
      <section className="block" aria-labelledby="ic-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="eyebrow">Tool · Claims</p>
          <h1 id="ic-h" style={{ marginBottom: 8 }}>
            Will Insurance Cover My Mold?
          </h1>
          <p
            className="speakable"
            style={{ maxWidth: 660, color: "var(--muted)", fontSize: 17 }}
          >
            The short version: sudden disasters are usually covered, slow
            leaks usually aren&apos;t, and floods need separate insurance.
            Answer three questions for an honest read on your situation.
          </p>
          <div style={{ marginTop: 24 }}>
            <InsuranceChecker />
          </div>
        </div>
      </section>
      <FaqSection heading="Insurance Checker: FAQ" items={[{ q: "Does homeowners insurance cover mold?", aHtml: "It depends on the cause. Sudden water damage is often covered; long-term neglect usually is not. Your policy wording decides." },{ q: "What evidence helps a claim?", aHtml: "Photos, dates, moisture readings and a written inspection report showing the source and timeline." },{ q: "What does the self-inspection checklist cover?", aHtml: "The checklist is a room-by-room guide you do yourself, built from EPA guidance. A professional inspection by a certified local specialist is a separate, paid service." }]} />
      <CtaBand
        title="Filing a claim? Get it documented first."
        sub="Insurers pay documented claims. A professional inspection with moisture mapping is the paperwork that wins."
      />
    </>
  );
}
