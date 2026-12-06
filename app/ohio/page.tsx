import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { getState, listCities } from "@/data";
import {
  JsonLd,
  serviceSchema,
  faqJsonLd,
  speakableSchema,
} from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero, QaCallout, ServicesStrip } from "@/components/hub";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import { stateFaqs } from "@/content/hub-faqs";

/**
 * OHIO STATE HUB — /ohio/
 * Static route that takes precedence over the generic app/[state]/page.tsx
 * template, following the same precedent as the bespoke Dayton town pages:
 * this page carries Ohio-only research, town-by-town Dayton metro detail,
 * and pillar cost/process content that the generic template cannot express.
 * All data below comes from the repo's own sources: data/seed/ohio.json,
 * the bespoke town pages, the pillar content (content/pillars/), the
 * process page, and rank-and-rent/dayton-metro-research.md. Nothing is
 * invented: no new statistics, prices, certifications, reviews, ratings,
 * addresses, or local claims. Cost figures are published ranges, labeled
 * as such.
 */

export const revalidate = 3600;

const URL = `${siteConfig.siteUrl}/ohio/`;

export const metadata: Metadata = {
  title: "Mold Remediation in Ohio | Certified Specialists, Free Inspections",
  description:
    "Certified mold remediation across Ohio — attic, crawl space, basement and black mold removal. Free inspections, transparent pricing, 24/7 response.",
  alternates: { canonical: URL },
};

/** Town-by-town summaries, each drawn from that town's own bespoke page. */
const TOWNS: { name: string; slug: string; blurb: string }[] = [
  {
    name: "Kettering",
    slug: "kettering",
    blurb:
      "The metro's most populous suburb (57,862 residents) and its oldest housing: 85.5% of homes were built before 1980, the median home dates to 1961, and the city itself documents creek water flooding into basements. The mold story here is age plus water, in the same house.",
  },
  {
    name: "Beavercreek",
    slug: "beavercreek",
    blurb:
      "Greene County's largest city (46,549) and Dayton's second-largest suburb. Its mold story is not old houses — it is one violent night and one failing drainage system: the May 27, 2019 EF3 tornado tore roofs off hundreds of Beavercreek homes, and the city's first stormwater study in 40 years found $15+ million in failing culverts and streams with no dedicated money to fix them.",
  },
  {
    name: "Huber Heights",
    slug: "huber-heights",
    blurb:
      "America's largest community of brick homes (43,455). Half the city was built in 1960–1979 by a single developer, and a 2019 tornado left roof breaches still feeding attic mold today. The basements behind the brick are 50 years old.",
  },
  {
    name: "Centerville",
    slug: "centerville",
    blurb:
      "The 1970s suburb (24,240): 48.2% of homes built in 1960–1979, median construction year 1977, and basements finished into family rooms that hide mold behind drywall until an inspection finds it. The oldest population in the service area — median age 48.8.",
  },
  {
    name: "Fairborn",
    slug: "fairborn",
    blurb:
      "The town that moved (34,510): old Osborn was relocated out of the Huffman Dam basin after the 1913 flood, then merged with Fairfield in 1950. Today 61.4% of homes predate 1980 and 48.8% are rented — the most renter-heavy town we serve — so the discovery is often a move-in inspection or a landlord's leak.",
  },
  {
    name: "Springboro",
    slug: "springboro",
    blurb:
      "The newest town (19,062): 56.0% of homes built in 1990–2009, median build 1996, and the most owner-occupied at 88.9%. Springboro looks new; its roofs, pipes, and basements are not new anymore. Its storm credential is a microburst, not a tornado: straight-line winds up to 80 mph through Settlers Walk on June 23, 2016.",
  },
  {
    name: "Troy",
    slug: "troy",
    blurb:
      "The Miami County seat (26,305), platted in 1807: built on the river, drowned in the Great Flood of 1913, rebuilt behind 3.5 miles of levee. 60.6% of homes predate 1980, and the river-and-levee story is the only one of its kind in our service area.",
  },
  {
    name: "Piqua",
    slug: "piqua",
    blurb:
      "The oldest town we serve (20,354): median build 1953, 77.0% of homes built before 1980, and the 1913 flood's deadliest day, when 44 people died in Shawnee. Surveyed in 1807 as Washington, renamed Piqua in 1816, incorporated in 1823.",
  },
  {
    name: "Xenia",
    slug: "xenia",
    blurb:
      "The Greene County seat (25,441), founded in 1803 at the forks of the Shawnee creeks: the only town in our service area hit by two violent tornadoes — the F5 of 1974 and the F4 of 2000 on nearly the same track — then rebuilt both times. 71.4% of homes predate 1980.",
  },
  {
    name: "Sidney",
    slug: "sidney",
    blurb:
      "The Shelby County seat (20,541), laid out in 1819 on the west bank of the Great Miami, about 40 miles north of Dayton and the northernmost town we serve. 62.4% of homes predate 1980.",
  },
];

export default function OhioHubPage() {
  const state = getState("ohio");
  if (!state) notFound();

  const cities = listCities(state.slug);
  const faqs = stateFaqs(state);
  const cityNames = cities.map((c) => c.name);

  // Numeric stats only from real datasets; null slots don't render.
  // (Ohio's humidity, pre-1980 share, and flood-risk fields are null in the
  // seed data, so only the national cost stat renders — as in the template.)
  const stats: { value: string; label: string; source: string }[] = [];
  if (state.avgHumidity) {
    stats.push({
      value: state.avgHumidity,
      label: "average relative humidity — above 60% is the mold danger zone (EPA)",
      source: `Source: ${state.avgHumiditySource ?? "NOAA climate normals"}`,
    });
  }
  if (state.housingPre1980Pct != null) {
    stats.push({
      value: `${state.housingPre1980Pct}%`,
      label: `of ${state.name} homes built before 1980 — older stock, more mold risk`,
      source: `Source: ${state.housingSource ?? "US Census, American Community Survey"}`,
    });
  }
  if (state.floodRisk) {
    stats.push({
      value: state.floodRisk,
      label: "flood risk — and mold follows water within 24–48 hours (EPA)",
      source: `Source: ${state.floodRiskSource ?? "FEMA flood data"}`,
    });
  }
  stats.push({
    value: "$2,368",
    label: "average US mold remediation cost — most jobs $10–$25/sq ft",
    source: "Source: HomeAdvisor, 2026",
  });

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: `Mold Remediation in ${state.name}`,
            description: state.metaDescription,
            url: URL,
            areaServed: [state.name, ...cityNames],
          }),
          faqJsonLd(faqs),
          speakableSchema({ url: URL, cssSelectors: [".speakable"] }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: state.name },
        ]}
      />

      <HubHero h1={`${state.name} Mold Remediation`} answer={state.heroAnswer} />

      {/* State mold-risk profile */}
      <section className="trust-strip block" aria-label={`${state.name} mold risk profile`}>
        <div className="wrap">
          <span
            className="eyebrow reveal"
            style={{
              color: "#ffd98a",
              background: "rgba(255,255,255,.1)",
              borderColor: "rgba(255,255,255,.25)",
            }}
          >
            Why {state.name} Gets Mold
          </span>
          <h2 style={{ color: "#fff" }} className="reveal">
            The {state.name} Mold-Risk Profile
          </h2>
          <p className="lede reveal" style={{ color: "#cfe3db" }}>
            {state.moldStory}
          </p>
          <div className="stat-row" style={{ marginTop: 24 }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="stat reveal"
                {...(i > 0 ? { "data-delay": String(Math.min(i, 4)) } : {})}
              >
                <div className="num" data-final={s.value}>
                  {s.value}
                </div>
                <div className="lbl">{s.label}</div>
                <div className="src">{s.source}</div>
              </div>
            ))}
          </div>
          <QaCallout q={`Why is mold such a problem in ${state.name}?`}>
            {state.heroAnswer}{" "}
            <span className="heo">
              Mold follows water — find the water, and you&apos;ve found the
              mold&apos;s address.
            </span>
            <br />
            <Link href="/services/mold-inspection-testing/">
              <strong>
                Not sure you have it? Get it tested <Icon name="arrow" />
              </strong>
            </Link>
          </QaCallout>
        </div>
      </section>

      {/* Cities grid */}
      <section className="block" aria-labelledby="cities-h">
        <div className="wrap">
          <span className="eyebrow reveal">Coverage</span>
          <h2 id="cities-h" className="reveal">
            Cities We Serve in {state.name}
          </h2>
          <p className="lede reveal">
            Every city page carries the same certified process: free
            inspection, transparent pricing, photo-documented work.
          </p>
          <div className="grid cols-3" style={{ marginTop: 26 }}>
            {cities.map((c, i) => (
              <div
                key={c.slug}
                className="card reveal"
                {...(i % 3 > 0 ? { "data-delay": String(i % 3) } : {})}
              >
                <div className="card-ic">
                  <Icon name="pin" />
                </div>
                <h3>{c.name}</h3>
                <p>{c.cardBlurb ?? c.moldStory}</p>
                <Link className="more" href={`/${state.slug}/${c.slug}/`}>
                  Mold remediation in {c.name} <Icon name="arrow" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dayton metro, town by town */}
      <section className="block alt" aria-labelledby="towns-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Dayton Metro</span>
          <h2 id="towns-h" className="reveal">
            The Dayton Metro, Town by Town
          </h2>
          <p className="lede reveal">
            Ohio is a big state, but our Ohio work is the Dayton metro —
            ten towns across Montgomery, Greene, Miami, Warren, and
            Shelby counties, each with its own housing stock, its own
            water story, and its own way of discovering mold. No two
            towns on this list get mold the same way, and no two town
            pages on this site say the same thing. Each town below has
            its own page with local detail, local pricing, and local
            questions.
          </p>
          <div className="grid cols-2" style={{ marginTop: 26 }}>
            {TOWNS.map((t, i) => (
              <div
                key={t.slug}
                className="card reveal"
                {...(i % 2 > 0 ? { "data-delay": "1" } : {})}
              >
                <div className="card-ic">
                  <Icon name="pin" />
                </div>
                <h3>{t.name}</h3>
                <p>{t.blurb}</p>
                <Link className="more" href={`/ohio/dayton/${t.slug}/`}>
                  Mold remediation in {t.name} <Icon name="arrow" />
                </Link>
              </div>
            ))}
          </div>
          <p className="reveal" style={{ marginTop: 24 }}>
            The pattern across the ten is the pattern of the metro
            itself: old housing, wet weather, and water that finds the
            lowest, darkest, least-visited part of the house. Kettering
            and Piqua age into it; Beavercreek and Huber Heights were
            stormed into it; Centerville finished its basements into
            it; Fairborn rents into it; Springboro is aging into it
            for the first time. The job is the same in every town —
            find the water, fix the water, then remove the mold — but
            the water arrives differently in each one, and the page
            for each town starts from that difference.
          </p>
        </div>
      </section>

      {/* Services strip */}
      <ServicesStrip
        eyebrow="Our Services"
        title={`Five Specialties, Available Across ${state.name}`}
        lede="Every job follows the same protocol: containment, removal, treatment, moisture fix, verification."
        hrefFor={(serviceSlug) => `/services/${serviceSlug}/`}
        alt
      />

      {/* Ohio's mold seasons */}
      <section className="block" aria-labelledby="seasons-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Calendar</span>
          <h2 id="seasons-h" className="reveal">
            Ohio&apos;s Mold Seasons — There Is No Off-Season
          </h2>
          <p className="lede reveal">
            Ohio&apos;s humid continental climate — roughly 40 inches
            of annual rainfall statewide (38.3 inches on 1961–1990
            normals, and the Dayton area runs wetter at about 42
            inches a year on NWS 1991–2020 normals), muggy summers,
            and freeze-thaw winters — makes mold a statewide,
            year-round issue, not a summer problem.
          </p>
          <p className="reveal">
            Dayton averages about 70% relative humidity — mornings
            around 80%, afternoons around 57% — and the NCEI
            1991–2020 normals show every month averaging 2–4 inches
            of precipitation, with no true dry season. Every month is
            mold-viable, and the indoor side of that is what matters:
            summer humidity routinely pushes indoor levels above 60%,
            past the EPA&apos;s 30–50% ideal, while winter&apos;s
            closed-up houses trap condensation.
          </p>
          <p className="reveal">
            The calendar still has a shape. Peak mold pressure runs
            May through September — humidity plus thunderstorms —
            with spring flooding along the Great Miami River
            watershed, and winter brings ice-dam attic mold and
            pipe-burst water damage. Seasonal freeze-thaw cycles open
            small foundation cracks that become water entry points
            each spring, which is why a house that was dry in
            February can be growing mold by June.
          </p>
        </div>
      </section>

      {/* How every job works */}
      <section className="block alt" aria-labelledby="process-h">
        <div className="wrap">
          <span className="eyebrow reveal">How It Works</span>
          <h2 id="process-h" className="reveal">
            How Every Ohio Job Works: Six Steps, Same Protocol
          </h2>
          <p className="lede reveal">
            Every job in Ohio follows the same documented six-step
            protocol — inspection, containment, removal, HEPA
            treatment, moisture-source repair, and verification — with
            photo documentation at each stage, so you see exactly what
            was found and what was fixed, even if you never enter the
            work zone yourself.
          </p>
          <div className="richtext" style={{ marginTop: 8 }}>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">1</span>
                <div>
                  <strong>Inspection and moisture mapping</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    A certified inspector examines the affected areas
                    with moisture meters and thermal imaging, maps
                    every colony, and identifies the moisture source
                    feeding it. You receive a written findings report
                    with photos before any work begins — and a fixed
                    quote.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">2</span>
                <div>
                  <strong>Containment</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    The work zone is sealed with polyethylene barriers
                    and placed under negative air pressure. Spores
                    cannot migrate into your living space during
                    remediation — this is the step that separates
                    professionals from handymen with bleach.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">3</span>
                <div>
                  <strong>Removal</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Contaminated porous materials (insulation,
                    drywall, carpet) are removed and bagged for
                    disposal. Non-porous surfaces (joists, sheathing,
                    concrete) are HEPA-vacuumed and mechanically
                    cleaned down to the substrate.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">4</span>
                <div>
                  <strong>HEPA treatment</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Every surface in the work zone gets HEPA-filtered
                    air scrubbing and antimicrobial treatment. Air
                    scrubbers run throughout the job and after,
                    capturing airborne spores down to 0.3 microns.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">5</span>
                <div>
                  <strong>Moisture-source repair</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    The cause gets fixed — bath vents rerouted
                    outside, roof leaks flagged for repair, drainage
                    corrected, ventilation balanced, dehumidifiers
                    installed. Mold without a fixed cause always
                    returns; this step is why ours doesn&apos;t.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">6</span>
                <div>
                  <strong>Verification</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Post-remediation verification: visual inspection,
                    moisture readings back in normal range, and photo
                    documentation of every stage. You get the full
                    report — proof of what was found and fixed.{" "}
                    <Link className="more" href="/process/">
                      Our certified process <Icon name="arrow" />
                    </Link>
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* What it costs in Ohio */}
      <section className="block" aria-labelledby="cost-h">
        <div className="wrap">
          <span className="eyebrow reveal">Transparent Pricing</span>
          <h2 id="cost-h" className="reveal">
            What Mold Remediation Costs in Ohio
          </h2>
          <p className="lede reveal">
            These are published ranges — not our prices, and not a
            quote for your home. Your free inspection produces the
            exact written quote. Nationally, professional remediation
            averages $1,223–$3,757, with most homeowners spending
            about $2,368 (HomeAdvisor, 2026), and most jobs run
            $10–$25 per square foot. Inspection costs $303–$1,075
            (Angi, 2026).
          </p>
          <p className="reveal">
            <strong>Attic mold:</strong> a small area under 100
            square feet runs $800–$1,500; a moderate attic of
            100–500 square feet — the most common job size — runs
            $1,500–$3,500; a whole-attic remediation runs
            $3,500–$7,000 or more. Insulation replacement adds $1.50
            to $3.50 per square foot.
          </p>
          <p className="reveal">
            <strong>Basement mold:</strong> a small unfinished area
            under 25 square feet runs $500–$1,500; a moderate area of
            25–100 square feet runs $1,500–$3,500; a large area over
            100 square feet runs $3,500–$6,000. A finished basement —
            drywall, insulation, and carpet that must be cut out and
            replaced rather than cleaned — runs $3,000–$10,000 or
            more, and flooding-related jobs in finished basements run
            higher still, often $6,000–$15,000. Sump pump installation
            adds $1,000 to $2,500 if the moisture source needs fixing.
          </p>
          <p className="reveal">
            <strong>Black mold:</strong> a small remediation under 10
            square feet runs $500–$1,500; a moderate remediation of
            10–100 square feet — the most common job size — runs
            $1,500–$3,500; a large or multi-room remediation runs
            $3,500–$8,000 or more. Whole-house contamination after
            major water damage can run $10,000 to $30,000. Inspection
            and testing typically adds $300 to $800.
          </p>
          <p className="reveal">
            <strong>Crawl space mold:</strong> a localized
            remediation under 100 square feet runs $500–$1,500, and a
            sealed 20-mil vapor barrier runs $1,500–$4,000 depending
            on size. What moves the price on any Ohio job: the
            affected area in square feet; the location (attic, crawl
            space, or basement); whether the moisture source needs
            fixing and not just the mold itself; how much finished
            material must come out; and whether verification testing
            is included. Any quote that ignores the water source
            should be treated with suspicion.
          </p>
          <p className="disclaimer reveal">
            Ranges: published national market data plus the pillar
            pages on this site. Ohio pricing is confirmed at your free
            inspection — no obligation, written quote.
          </p>
        </div>
      </section>

      {/* Ohio mold law */}
      <section className="block alt" aria-labelledby="law-h">
        <div className="wrap">
          <span className="eyebrow reveal">Know the Rules</span>
          <h2 id="law-h" className="reveal">
            Ohio Mold Law: What Homeowners Should Know
          </h2>
          <p className="lede reveal">
            Ohio does not require a dedicated state mold-remediation
            license or certification — unlike Florida, Texas, and New
            York, which do license mold professionals. Ohio licenses
            lead abatement, not mold. Contractors should follow EPA
            and IICRC S520 remediation guidelines, and homeowners
            should verify any contractor&apos;s general credentials
            and insurance. Structural repairs, demolition, or general
            contracting work done alongside remediation may require a
            contractor license from the Ohio Department of Commerce.
          </p>
          <p className="reveal">
            Disclosure is where Ohio law does touch mold directly.
            There is no mold-specific statute, but Ohio Revised Code
            5302.30&apos;s Residential Property Disclosure Form —
            required for one-to-four-unit sales — specifically asks
            whether the property has been inspected for mold, and its
            water-intrusion section covers mold inspections or
            remediation performed, plus past and present water
            intrusion and moisture damage. Visible mold or a failed
            inspection can stall or kill a sale: buyers walk from mold
            they find, not mold you disclose, and professional
            remediation with moisture-fix documentation protects your
            price.
          </p>
        </div>
      </section>

      {/* Ohio's flood record */}
      <section className="block" aria-labelledby="flood-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Flood Record</span>
          <h2 id="flood-h" className="reveal">
            Ohio&apos;s Flood Record, in Brief
          </h2>
          <p className="lede reveal">
            Ohio&apos;s mold story starts with its flood story. The
            Great Dayton Flood of March 21–26, 1913 — Ohio&apos;s
            greatest natural disaster — put downtown Dayton under up
            to 20 feet of water after 8–11 inches of rain fell in
            three days: an estimated 360 people died, and damage
            topped $100 million in 1913 dollars.
          </p>
          <p className="reveal">
            Dayton&apos;s answer became the national model. The Ohio
            General Assembly passed the Conservancy Act — signed
            March 17, 1914 — and the Miami Conservancy District was
            officially created in June 1915. Under chief engineer
            Arthur Ernest Morgan it built five dry dams, 43 miles of
            levees, and river-channel improvements between 1918 and
            1922, at a cost exceeding $32 million. Since completion
            it has protected the Dayton area from flooding more than
            1,500 times, and the Ohio model was later copied by
            Indiana, New Mexico, Colorado, and others.
          </p>
          <p className="reveal">
            The statewide picture is worth one honest paragraph too.
            Ohio counts 1,160 repetitive-loss structures plus 42
            severe-repetitive-loss structures (Ohio EMA State Hazard
            Mitigation Plan, May 2014 revision — the latest public
            statewide count found), and the top repetitive-loss
            counties are Washington, Hancock, Ottawa, Hamilton, Erie,
            and Cuyahoga — no Dayton-metro county in the top 12. The
            river risk is controlled here, which is why the metro
            does not appear in the state&apos;s worst list. And the
            housing behind it all is old: the median year built for
            Ohio residential properties is 1965 on county assessor
            records — roughly half of Ohio homes are 60 or more years
            old.{" "}
            <Link className="more" href="/stories/dayton-flood-history/">
              Why Dayton basements still flood <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      {/* State FAQ */}
      <section className="block" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">{state.name} Questions</span>
          <h2 id="faq-h" className="reveal">
            Mold Questions {state.name} Homeowners Ask
          </h2>
          <p className="lede reveal">
            Straight answers. Every answer links deeper — that&apos;s what
            makes this a hub.
          </p>
          <div className="reveal" style={{ marginTop: 24, maxWidth: 860 }}>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title={`Free Mold Inspection in ${state.name}`}
        sub="No obligation. We'll find the mold, scope the job, and give you a written quote — free."
      />
    </>
  );
}
