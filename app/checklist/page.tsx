import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChecklistGate } from "@/components/ChecklistGate";
import { CtaBand } from "@/components/CtaBand";
import { CHECKLIST_ITEM_COUNT } from "@/components/checklist-data";

export const metadata: Metadata = {
  title: `Mold Self-Inspection Checklist`,
  description: `Mold Self-Inspection Checklist: ${CHECKLIST_ITEM_COUNT} checks across 8 rooms, built from EPA guidance. A DIY guide, not a professional inspection.`,
  alternates: { canonical: `${siteConfig.siteUrl}/checklist/` },
};

export default function ChecklistPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Mold Self-Inspection Checklist" }]}
      />
      <section className="block" aria-labelledby="checklist-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="eyebrow">Printable checklist</p>
          <h1 id="checklist-h" style={{ marginBottom: 8 }}>
            Mold Self-Inspection Checklist
          </h1>
          <p style={{ maxWidth: 640, color: "var(--muted)" }}>
            {CHECKLIST_ITEM_COUNT} checks across 8 rooms, from the attic to the gutters. Built from EPA guidance, honest and actionable, zero
            fluff. This is a self-inspection guide for checking your own
            home yourself, not a professional inspection. A professional inspection by a
            certified local specialist is a separate, paid service.
          </p>
          <div style={{ marginTop: 20 }}>
            <ChecklistGate />
          </div>
          <p style={{ marginTop: 18, maxWidth: 640 }}>
            <a
              className="btn btn-ghost"
              href="/downloads/mold-removal-checklist.pdf"
              download
            >
              Download the printable PDF checklist
            </a>
          </p>
          <p style={{ maxWidth: 640, color: "var(--muted)" }}>
            Prefer paper? The PDF has all {CHECKLIST_ITEM_COUNT} checks in a
            print-ready format, so you can work through your home room by
            room with a pen.
          </p>
        </div>
      </section>
      <section className="block" aria-labelledby="signs-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <h2 id="signs-h">Signs to Look For</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Musty, earthy odor that does not clear with ventilation</li>
            <li>Dark spotting or fuzzy growth on walls, ceilings, caulk lines or joists</li>
            <li>Water stains, peeling paint or warped paneling</li>
            <li>Condensation on windows or pipes, and indoor humidity above 60%</li>
            <li>Allergy-like symptoms that ease when you leave the house</li>
          </ul>
          <h2 style={{ marginTop: 32 }}>Where Mold Hides</h2>
          <p style={{ maxWidth: 640, color: "var(--muted)" }}>
            Attic roof sheathing, basement wall bases, crawl spaces,
            bathroom caulk and ceilings, under sinks, and behind stored
            items where air does not move. The checklist walks you through
            each spot room by room.
          </p>
          <h2 style={{ marginTop: 32 }}>When to Call a Professional</h2>
          <ul style={{ lineHeight: 1.8 }}>
            <li>Growth covers more than about 10 square feet (EPA homeowner guidance)</li>
            <li>Mold is inside walls, HVAC ducts, or after sewage or flood water</li>
            <li>Someone at home has asthma, allergies or a weakened immune system</li>
            <li>You can smell it but cannot find it, or it keeps coming back</li>
          </ul>
          <p style={{ maxWidth: 640, color: "var(--muted)" }}>
            A professional inspection is separate from this
            self-inspection checklist. Call{" "}
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a> to
            book one with a certified local specialist in the Dayton, Ohio
            area.
          </p>
        </div>
      </section>
      <FaqSection heading="Self-Inspection Checklist: FAQ" items={[{ q: "What does the checklist cost?", aHtml: "Nothing. The checklist is a guide you do yourself, available to download and print. A professional inspection by a certified local specialist is a separate, paid service." },{ q: "Which areas do you serve?", aHtml: "Dayton, Ohio and surrounding Miami Valley communities, including Kettering, Beavercreek, Huber Heights, Centerville, Fairborn, Springboro, Troy, Piqua, Xenia and Sidney." },{ q: "How do I book a professional inspection?", aHtml: "Call the number on this page. A certified local specialist confirms the inspection fee and scope before the visit, then gives you written findings and a quote." }]} />
      <CtaBand
        title="Found something worrying?"
        sub="The checklist tells you what to look for. A professional inspection tells you exactly what it means and what it will cost to fix."
      />
    </>
  );
}
