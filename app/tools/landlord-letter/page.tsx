import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { LandlordLetterGenerator } from "@/components/LandlordLetterGenerator";

export const metadata: Metadata = {
  title: `Landlord Mold Complaint Letter Generator`,
  description:
    "Generate a formal mold complaint letter to your landlord citing Ohio Revised Code §5321.04. Printable, ready in 2 minutes.",
  alternates: { canonical: `${siteConfig.siteUrl}/tools/landlord-letter/` },
};

export default function LandlordLetterPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools/" },
          { name: "Landlord Letter Generator" },
        ]}
      />
      <section className="block" aria-labelledby="ll-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="eyebrow">Tool · For renters</p>
          <h1 id="ll-h" style={{ marginBottom: 8 }}>
            Landlord Mold Complaint Letter Generator
          </h1>
          <p
            className="speakable"
            style={{ maxWidth: 660, color: "var(--muted)", fontSize: 17 }}
          >
            Ohio landlords must keep rentals fit and habitable, including
            fixing mold from building defects and plumbing failures (Ohio
            Revised Code §5321.04). Put it in writing: a formal letter gets
            attention that phone calls don&apos;t.
          </p>
          <div style={{ marginTop: 24 }}>
            <LandlordLetterGenerator />
          </div>
        </div>
      </section>
      <FaqSection heading="Landlord Mold Letter: FAQ" items={[{ q: "What should a mold complaint letter include?", aHtml: "The address, where the mold is, when you first noticed it, health effects, photos, and a clear request with a date." },{ q: "Does Ohio law cover mold in rentals?", aHtml: "Ohio landlords must keep rentals fit and habitable. Keep copies of every notice you send." },{ q: "What does the self-inspection checklist cover?", aHtml: "The checklist is a room-by-room guide you do yourself, built from EPA guidance. A professional inspection by a certified local specialist is a separate, paid service." }]} />
      <CtaBand
        title="Landlord won't act? Document it, then get an inspection."
        sub="An inspection gives you a written professional assessment, the strongest evidence a tenant can have."
      />
    </>
  );
}
