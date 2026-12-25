import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import { JsonLd, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mold Guides`,
  description:
    "Sourced, no-nonsense guides: mold myths debunked, mold risk by home type, room-by-room inspection, buying a home with mold, and state licensing.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/` },
};

const GUIDES = [
  {
    slug: "mold-myths",
    name: "Mold Myths, Debunked",
    blurb:
      "Black mold panic, bleach, ozone machines, 'mold-resistant' paint: what the EPA and CDC actually say, with sources.",
  },
  {
    slug: "home-types",
    name: "Mold Risk by Home Type",
    blurb:
      "Why 1960s slab ranches, 1920s brick homes, and manufactured homes each grow mold differently, and what to check in each.",
  },
  {
    slug: "room-by-room",
    name: "Where Mold Hides: Room by Room",
    blurb:
      "Bathroom, window sills, HVAC vents, exterior-wall closets, under sinks: the cause, what to look for, and your first action in each spot.",
  },
  {
    slug: "buying-home",
    name: "Buying a Home with Mold",
    blurb:
      "How mold disclosure works (Ohio verified), what to do when an inspection finds mold, and how to negotiate remediation before closing.",
  },
  {
    slug: "state-licensing",
    name: "Mold Licensing, State by State",
    blurb:
      "Which states require a mold license (TX, FL, LA, NY verified), where Ohio and Maryland stand, and how to verify any contractor.",
  },
  {
    slug: "proper-scope",
    name: "What a Proper Mold Job Includes",
    blurb:
      "The 10-item scope-of-work template: containment, negative air, HEPA, clearance testing, documentation, warranty. Hold any contractor to this.",
  },
  {
    slug: "tenant-rights-mold",
    name: "Tenant Rights and Mold",
    blurb:
      "Can you break a lease because of mold? Can you withhold rent? Written notice first, the warranty of habitability, and the painted-over mold cover-up.",
  },
  {
    slug: "mold-health",
    name: "Mold and Your Health",
    blurb:
      "What the science actually says about mold exposure, symptoms and who is most at risk, with sources.",
  },
  {
    slug: "selling-home",
    name: "Selling a Home With Mold",
    blurb:
      "Ohio disclosure, inspection strategy and negotiation when mold shows up before or during a sale.",
  },
  {
    slug: "property-managers",
    name: "Mold Guide for Property Managers",
    blurb:
      "Intake, documentation and vendor management for rental portfolios dealing with mold complaints.",
  },
  {
    slug: "mold-removal-companies-compared",
    name: "Mold Removal Companies, Compared",
    blurb:
      "National chains, local specialists, and MoldMelt's model, built only on the Rochester seed research. How to choose, and what company type does not tell you.",
  },
];

export default function GuidesIndexPage() {
  const url = `${siteConfig.siteUrl}/guides/`;
  return (
    <>
      <JsonLd data={speakableSchema({ url, cssSelectors: [".speakable"] })} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Guides" }]} />
      <HubHero
        h1="Mold Guides"
        answer="Sourced, plain-language guides for homeowners: every factual claim carries a source or is labeled as general guidance. No myths, no invented statistics."
      />

      {/* Before/after image: AI illustration, honestly labeled */}
      <section className="block" aria-label="Mold guides before and after">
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
                src="/images/hubs/guides-before-after.webp"
                alt="AI-generated illustration of a homeowner reading a guide, before and after: a worried homeowner in a mold-stained room on the left, the same homeowner relaxed in a clean bright room on the right."
                width={1920}
                height={1280}
                loading="lazy"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <span className="ba-tag before">BEFORE</span>
              <span className="ba-tag after">AFTER</span>
            </div>
            <p className="src-note" style={{ marginTop: 10 }}>
              AI-generated illustration of a homeowner reading a guide, before
              and after. Illustrative image, not a photo of a real job.
            </p>
          </figure>
        </div>
      </section>

      <section className="block" aria-labelledby="guides-h">
        <div className="wrap">
          <h2 id="guides-h" className="reveal" style={{ marginBottom: 24 }}>
            All Guides
          </h2>
          <div className="grid cols-2">
            {GUIDES.map((g, i) => (
              <div
                key={g.slug}
                className="card reveal"
                {...(i % 2 > 0 ? { "data-delay": "1" } : {})}
              >
                <h3>{g.name}</h3>
                <p>{g.blurb}</p>
                <Link className="more" href={`/guides/${g.slug}/`}>
                  Read the guide <Icon name="arrow" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIX 3 angle wiring: quote fairness + renter tools, Dayton stories.
          Story pages are built by FIX 2 (app/stories/…), paths must match. */}
      <section className="block alt" aria-labelledby="tools-stories-h">
        <div className="wrap">
          <span className="eyebrow reveal">Dayton, Start Here</span>
          <h2 id="tools-stories-h" className="reveal">
            Tools & Local Stories
          </h2>
          <div className="grid cols-2" style={{ marginTop: 26 }}>
            <div className="card reveal">
              <h3>Is That Mold Quote Fair?</h3>
              <p>
                Paste a remediation quote and check it for red flags: missing
                containment, no moisture-source fix, no clearance testing,
                flat pricing, pressure tactics.
              </p>
              <Link className="more" href="/tools/quote-checker/">
                Check a quote <Icon name="arrow" />
              </Link>
            </div>
            <div className="card reveal" data-delay="1">
              <h3>Ohio Renter? Make Your Landlord Fix the Mold</h3>
              <p>
                Generate a formal mold complaint letter citing Ohio Revised
                Code §5321.04. Printable, ready in 2 minutes.
              </p>
              <Link className="more" href="/tools/landlord-letter/">
                Generate the letter <Icon name="arrow" />
              </Link>
            </div>
            <div className="card reveal">
              <h3>
                The 2019 Tornadoes Are Still Growing Mold in Dayton Attics
              </h3>
              <p>
                Months after the 2019 Memorial Day tornadoes, Dayton
                homeowners were still discovering attic mold (Dayton Daily
                News, 2019). Why storm damage hides, and what to check now.
              </p>
              <Link className="more" href="/stories/tornado-mold-dayton/">
                Read the story <Icon name="arrow" />
              </Link>
            </div>
            <div className="card reveal" data-delay="1">
              <h3>
                Why Dayton Basements Flood: From the 1913 Flood to the Miami
                Conservancy District
              </h3>
              <p>
                After the 1913 Great Flood, Dayton invented modern flood
                control, but basements still flood. What the floodplain
                means for your home.
              </p>
              <Link className="more" href="/stories/dayton-flood-history/">
                Read the story <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection heading="Mold Guides: FAQ" items={[{ q: "Are these guides medical advice?", aHtml: "No. Guides are educational and cite sources such as the EPA and CDC. For health questions, talk to a qualified medical professional." },{ q: "Where should I start if I just found mold?", aHtml: "Start with the Mold Self-Inspection Checklist to map what you can see, then read the room-by-room guide. Growth over about 10 square feet is a job for a professional." },{ q: "What does the Mold Self-Inspection Checklist cover?", aHtml: "It is a room-by-room guide you work through yourself to map visible growth and moisture signs before deciding on next steps. A professional inspection by a certified local specialist is a separate, paid service." }]} />
      <CtaBand
        title="Reading is good. Inspecting is better."
        sub="Inspection, written scope, fixed price. We'll find the moisture and show you exactly what's happening."
      />
    </>
  );
}
