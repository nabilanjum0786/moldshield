import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import { CtaCard } from "@/components/content";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DisclosureNotice } from "@/components/DisclosureNotice";
import { HubHero } from "@/components/hub";
import { JsonLd, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `About Us`,
  description:
    "Who we are: we connect Dayton-area homeowners with certified local mold specialists, publish real price ranges, and insist on fixing the moisture cause.",
  alternates: { canonical: `${siteConfig.siteUrl}/about/` },
};

const PRINCIPLES: [string, string][] = [
  [
    "Certified local specialists, documented protocol",
    "Every job follows EPA and IICRC S520 remediation guidelines: containment under negative air, HEPA filtration, and post-remediation verification. No shortcuts, no bleach-and-paint cover-ups.",
  ],
  [
    "Real prices, published upfront",
    "Every service page carries genuine price ranges so you can budget before anyone visits. Your inspection visit ends with a written quote, the number doesn't move once work starts.",
  ],
  [
    "We fix the cause, not just the colony",
    "A remediation without moisture-source repair is a recurring subscription. We reroute vents, correct drainage, balance ventilation, and install dehumidification, then verify with moisture readings.",
  ],
  [
    "Photo proof of everything",
    "Before, during, and after: severity-rated photo reports. You see exactly what was found and what was fixed, even if you never enter the attic, crawl space, or basement yourself.",
  ],
];

export default function AboutPage() {
  const url = `${siteConfig.siteUrl}/about/`;
  return (
    <>
      <JsonLd
        data={[speakableSchema({ url, cssSelectors: [".speakable"] })]}
      />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "About Us" }]}
      />

      <HubHero
        h1={`About ${siteConfig.brandName}`}
        answer={`${siteConfig.brandName} connects homeowners in the Dayton, Ohio area with certified local mold specialists. It was built on a simple frustration: homeowners facing mold get vague quotes, scare tactics, and jobs that treat the symptom while the moisture source keeps feeding the problem. Our partner specialists work to a documented protocol: published price ranges, photo-documented work, and every remediation paired with a fix for the cause.`}
      />

      {/* Before/after image: AI illustration, honestly labeled */}
      <section className="block" aria-label="Home restoration before and after">
        <div className="wrap">
          <figure style={{ margin: 0 }}>
            <div
              style={{
                position: "relative",
                borderRadius: "var(--radius)",
                overflow: "hidden",
              }}
            >
              <img
                src="/images/hubs/about-before-after.webp"
                alt="AI-generated illustration of a living room restored after mold damage, before and after: mold-covered walls and peeling paint on the left, a clean bright living room on the right."
                width={1920}
                height={1280}
                loading="lazy"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <span className="ba-tag before">BEFORE</span>
              <span className="ba-tag after">AFTER</span>
            </div>
            <p className="src-note" style={{ marginTop: 10 }}>
              AI-generated illustration of a restored living room, before and
              after. Illustrative image, not a photo of a real job.
            </p>
          </figure>
        </div>
      </section>

      <section className="block" aria-labelledby="how-h">
        <div className="wrap">
          <span className="eyebrow reveal">How We Work</span>
          <h2 id="how-h" className="reveal">
            Four Principles, Every Job
          </h2>
          <div className="grid cols-2" style={{ marginTop: 24 }}>
            {PRINCIPLES.map(([title, body], i) => (
              <div
                key={title}
                className="card reveal"
                {...(i % 2 > 0 ? { "data-delay": "1" } : {})}
              >
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="wont-h">
        <div className="wrap">
          <span className="eyebrow reveal">Our Promise</span>
          <h2 id="wont-h" className="reveal">
            What We Won&apos;t Do
          </h2>
          <p className="lede reveal">
            We won&apos;t invent health claims to scare you into a bigger job. We cite what the EPA and CDC actually say. We won&apos;t recommend
            remediation when cleaning or a simple repair will do. And if your
            inspection finds a clean home, we&apos;ll tell you so and
            leave. That honesty is the whole business model: most of our work
            comes from people who trust us because we once told them they
            didn&apos;t need us.
          </p>
        </div>
      </section>

      <FaqSection heading="About MoldMelt: FAQ" items={[{ q: "Who actually does the remediation work?", aHtml: "Certified local mold specialists in the Dayton, Ohio area. MoldMelt connects homeowners with those specialists and publishes price ranges and guidance so you can judge quotes with open eyes." },{ q: "Do you publish real prices?", aHtml: "Yes. Service and cost pages carry published 2026 national ranges with sources. Your exact price comes from a written quote after an inspection visit." },{ q: "What does the Mold Self-Inspection Checklist cover?", aHtml: "It is a room-by-room guide you work through yourself to map visible growth and moisture signs before deciding on next steps. A professional inspection by a certified local specialist is a separate, paid service." }]} />
      <DisclosureNotice variant="full" />

      <div style={{ marginTop: 8 }}>
        <CtaCard
          title="Meet Us the Easy Way: Book an Inspection"
          body="A certified inspector, moisture mapping, written findings with photos. We'll tell you honestly if your home is clean."
        />
      </div>
    </>
  );
}
