import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FloodPlanner } from "@/components/FloodPlanner";

export const metadata: Metadata = {
  title: `14-Day Flood Recovery Planner`,
  description:
    "Day-by-day flood recovery plan: what to do each day for 14 days after a water event, anchored on the EPA 24–48 hour mold rule. Printable.",
  alternates: { canonical: `${siteConfig.siteUrl}/tools/flood-planner/` },
};

export default function FloodPlannerPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Tools", href: "/tools/" },
          { name: "14-Day Flood Recovery Planner" },
        ]}
      />
      <section className="block" aria-labelledby="fp-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="eyebrow">Tool · Emergencies</p>
          <h1 id="fp-h" style={{ marginBottom: 8 }}>
            14-Day Flood Recovery Planner
          </h1>
          <p
            className="speakable"
            style={{ maxWidth: 660, color: "var(--muted)", fontSize: 17 }}
          >
            Water damage is a race against the 48-hour clock. EPA says mold
            can begin growing within 24–48 hours. Pick your event date and get
            a concrete action plan for every day.
          </p>
          <div style={{ marginTop: 24 }}>
            <FloodPlanner />
          </div>
        </div>
      </section>
      <FaqSection heading="Flood Recovery Planner: FAQ" items={[{ q: "How fast does mold grow after a flood?", aHtml: "Within 24 to 48 hours of water exposure (EPA guidance). Drying fast is the whole game." },{ q: "What do I do first after flooding?", aHtml: "Stop the water if safe, remove standing water, dry everything you can, and photograph the damage before cleanup." },{ q: "What does the self-inspection checklist cover?", aHtml: "The checklist is a room-by-room guide you do yourself, built from EPA guidance. A professional inspection by a certified local specialist is a separate, paid service." }]} />
      <CtaBand
        title="Past day 5 and still damp? Don't wait it out."
        sub="Drying problems compound daily. An inspection tells you exactly where you stand."
      />
    </>
  );
}
