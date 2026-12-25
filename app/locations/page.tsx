import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { listStates, listCities, listTowns } from "@/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Icon } from "@/components/icons";
import { JsonLd, speakableSchema } from "@/lib/schema";

/**
 * All Locations, the SEO safety-net page: every live state, city, and
 * town as plain text links (no JS needed). Grows automatically as the
 * data layer grows.
 */
export const metadata: Metadata = {
  title: `All Service Locations`,
  description:
    "MoldMelt connects homeowners with certified local mold specialists across the Dayton, Ohio area. Browse every town, with local mold-risk detail.",
  alternates: { canonical: `${siteConfig.siteUrl}/locations/` },
};

export default function LocationsPage() {
  const url = `${siteConfig.siteUrl}/locations/`;
  const states = listStates();
  return (
    <>
      <JsonLd data={[speakableSchema({ url, cssSelectors: [".speakable"] })]} />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "All Locations" }]}
      />
      <HubHero
        h1="All Service Locations"
        answer="MoldMelt connects homeowners with certified local mold specialists in every town listed here. Each location page carries local mold-risk detail, published pricing ranges, and the same documented process: inspection, transparent pricing, photo-documented work."
      />

      {/* Before/after image: AI illustration, honestly labeled */}
      <section className="block" aria-label="Service locations before and after">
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
                src="/images/hubs/locations-before-after.webp"
                alt="AI-generated illustration of a house exterior, before and after: mold-stained siding and a neglected yard on the left, clean siding and a tidy yard on the right."
                width={1920}
                height={1280}
                loading="lazy"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <span className="ba-tag before">BEFORE</span>
              <span className="ba-tag after">AFTER</span>
            </div>
            <p className="src-note" style={{ marginTop: 10 }}>
              AI-generated illustration of a home exterior, before and after.
              Illustrative image, not a photo of a real job.
            </p>
          </figure>
        </div>
      </section>

      <section className="block" aria-labelledby="loc-h">
        <div className="wrap">
          <span className="eyebrow reveal">Coverage Map</span>
          <h2 id="loc-h" className="reveal">
            Where Partner Specialists Serve
          </h2>
          {states.map((st) => (
            <div key={st.slug} style={{ marginTop: 28 }}>
              <h3 className="reveal">
                <Link href={`/${st.slug}/`}>{st.name}</Link>
              </h3>
              {listCities(st.slug).map((c) => (
                <div key={c.slug} style={{ marginTop: 14 }}>
                  <p style={{ margin: "0 0 6px" }}>
                    <Link
                      href={`/${st.slug}/${c.slug}/`}
                      style={{ fontWeight: 700 }}
                    >
                      {c.name}, {st.name} <Icon name="arrow" />
                    </Link>
                  </p>
                  <div className="reveal">
                    {listTowns(st.slug, c.slug).map((t) => (
                      <Link
                        key={t.slug}
                        className="pill"
                        href={`/${st.slug}/${c.slug}/${t.slug}/`}
                      >
                        {t.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <FaqSection heading="Service Locations: FAQ" items={[{ q: "What is the Mold Self-Inspection Checklist?", aHtml: "The Mold Self-Inspection Checklist is a guide you work through yourself to map what you can see. A professional inspection by a certified local specialist is a separate, paid service." },{ q: "Which areas do you serve?", aHtml: "MoldMelt connects homeowners with certified local mold specialists serving Dayton, Ohio and surrounding Miami Valley communities, including Springfield, Kettering, Beavercreek, Huber Heights, Fairborn, Troy, Xenia, Riverside, Trotwood, Centerville, Lebanon, Sidney, Piqua, Miamisburg, Springboro, Vandalia, Clayton, Englewood, West Carrollton, Franklin, Tipp City, Oakwood and Bellbrook." },{ q: "How do I book a professional inspection?", aHtml: "Call the number on this page. A certified local specialist confirms the inspection fee and scope before the visit, then gives you written findings and a quote." }]} />
    </>
  );
}
