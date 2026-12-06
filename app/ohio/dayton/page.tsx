import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import {
  getState,
  getCity,
  listTowns,
  formatPopulation,
} from "@/data";
import {
  JsonLd,
  serviceSchema,
  faqJsonLd,
  speakableSchema,
} from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero, QaCallout, ServicesStrip, RiskCards, Pills } from "@/components/hub";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import { CostEstimator } from "@/components/CostEstimator";
import { cityFaqs } from "@/content/hub-faqs";

/**
 * DAYTON CITY HUB — /ohio/dayton/
 * Static route that takes precedence over the generic
 * app/[state]/[city]/page.tsx template, following the same precedent as the
 * bespoke Dayton town pages: this page carries Dayton-only research — the
 * ten-town metro, the storm history, the real neighborhood list — that the
 * generic template cannot express. All facts below come from the repo's own
 * sources: data/seed/dayton.json, the bespoke town pages, the two story
 * pages, the storm record (data/storm-events.json), the pillar content
 * (content/pillars/), the process page, and
 * rank-and-rent/dayton-metro-research.md. Nothing is invented: no new
 * statistics, prices, certifications, reviews, ratings, addresses, or
 * local claims. Cost figures are published ranges, labeled as such.
 */

export const revalidate = 3600;

const URL = `${siteConfig.siteUrl}/ohio/dayton/`;

export const metadata: Metadata = {
  title: "Mold Remediation in Dayton, OH | Free Inspections, 24/7",
  description:
    "Certified mold remediation in Dayton, Ohio — attic, basement, crawl space and black mold. Free inspections, transparent pricing, 24/7 emergency response.",
  alternates: { canonical: URL },
};

/** Town-by-town summaries, each drawn from that town's own bespoke page. */
const TOWNS: { name: string; slug: string; blurb: string }[] = [
  {
    name: "Kettering",
    slug: "kettering",
    blurb:
      "Dayton's largest suburb, just south — 57,862 people, 85.5% of homes built before 1980, median home 1961, and creek water documented flooding into basements. The oldest housing in the metro, minutes from downtown.",
  },
  {
    name: "Beavercreek",
    slug: "beavercreek",
    blurb:
      "East on the Greene County line — 46,549 people, and the town the May 27, 2019 EF3 hit hardest, tearing roofs off hundreds of homes. The city's first stormwater study in 40 years found $15+ million in failing culverts and streams with no dedicated money to fix them.",
  },
  {
    name: "Huber Heights",
    slug: "huber-heights",
    blurb:
      "Northeast on the I-70 corridor — 43,455 people in America's largest community of brick homes, half built in 1960–1979 by a single developer, with 2019 tornado roof breaches still feeding attic mold today.",
  },
  {
    name: "Centerville",
    slug: "centerville",
    blurb:
      "South on Far Hills Avenue — 24,240 people, 48.2% built in 1960–1979, median 1977, and finished basements that hide mold behind drywall until an inspection finds it. The oldest population in the service area, median age 48.8.",
  },
  {
    name: "Fairborn",
    slug: "fairborn",
    blurb:
      "East past Wright-Patterson — 34,510 people in the town that moved for the Huffman Dam and merged in 1950. 61.4% of homes pre-1980 and 48.8% rented — the most renter-heavy town we serve.",
  },
  {
    name: "Springboro",
    slug: "springboro",
    blurb:
      "South on the Warren County line — 19,062 people, the newest town: 56.0% built in 1990–2009, median 1996, 88.9% owner-occupied. Its storm credential is the June 23, 2016 microburst, 80 mph straight-line winds through Settlers Walk.",
  },
  {
    name: "Troy",
    slug: "troy",
    blurb:
      "North on the Great Miami — 26,305 people, the Miami County seat platted in 1807, drowned in 1913, rebuilt behind 3.5 miles of levee. 60.6% of homes pre-1980.",
  },
  {
    name: "Piqua",
    slug: "piqua",
    blurb:
      "North past Troy — 20,354 people, the oldest town we serve: median build 1953, 77.0% pre-1980, and the 1913 flood's deadliest day, when 44 people died in Shawnee.",
  },
  {
    name: "Xenia",
    slug: "xenia",
    blurb:
      "East, the Greene County seat — 25,441 people, founded in 1803, hit by the F5 of 1974 and the F4 of 2000 on nearly the same track and rebuilt twice. 71.4% of homes pre-1980.",
  },
  {
    name: "Sidney",
    slug: "sidney",
    blurb:
      "Forty miles north — 20,541 people, the Shelby County seat laid out in 1819, the northernmost town we serve. 62.4% of homes pre-1980.",
  },
];

export default function DaytonHubPage() {
  const state = getState("ohio");
  const city = getCity("ohio", "dayton");
  if (!state || !city) notFound();

  const towns = listTowns("ohio", "dayton");
  const faqs = cityFaqs(state, city);
  const townNames = towns.map((t) => t.name);

  const stats: { value: string; label: string; source: string }[] = [];
  if (city.population != null) {
    stats.push({
      value: formatPopulation(city.population),
      label: `residents in ${city.name} — every home a potential job`,
      source: "Source: US Census",
    });
  }
  if (city.housingPre1980Pct != null) {
    stats.push({
      value: `${city.housingPre1980Pct}%`,
      label: `of ${city.name} homes built before 1980`,
      source: "Source: US Census, American Community Survey",
    });
  }
  if (city.annualRainfallIn != null) {
    stats.push({
      value: `${city.annualRainfallIn} in`,
      label: "average annual rainfall — water is mold's invitation",
      source: "Source: NOAA climate normals",
    });
  }
  stats.push({
    value: "24–48 hrs",
    label: "for mold to start growing after water damage",
    source: "Source: EPA guidance",
  });

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: `Mold Remediation in ${city.name}, ${state.name}`,
            description: city.metaDescription,
            url: URL,
            areaServed: [city.name, ...townNames, state.name],
          }),
          faqJsonLd(faqs),
          speakableSchema({ url: URL, cssSelectors: [".speakable"] }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: state.name, href: `/${state.slug}/` },
          { name: city.name },
        ]}
      />

      <HubHero
        h1={`Mold Remediation in ${city.name}, ${state.name}`}
        answer={city.heroAnswer}
      />

      {/* City data strip */}
      <section className="trust-strip block" aria-label={`${city.name} mold facts`}>
        <div className="wrap">
          <div className="stat-row">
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
        </div>
      </section>

      {/* Hyperlocal intro */}
      <section className="block" aria-labelledby="local-h">
        <div className="wrap">
          <span className="eyebrow reveal">
            {city.name}, {state.name}
          </span>
          <h2 id="local-h" className="reveal">
            Why {city.name} Homes Get Mold
          </h2>
          {city.climateNote && <p className="lede reveal">{city.climateNote}</p>}
          {city.housingNote && <p className="lede reveal">{city.housingNote}</p>}
          <p className="reveal">
            We serve {city.neighborhoods.join(", ")} and the surrounding
            communities — every visit follows the same certified protocol:
            containment, removal, treatment, moisture fix, verification.
          </p>
          <QaCallout q={`How do I know if my ${city.name} home has a mold problem?`}>
            Musty odors that survive cleaning, visible spots on ceilings or
            walls, allergy symptoms that ease when you leave the house — any of
            these earns a free inspection.{" "}
            <span className="heo">
              Your house is the experiment — track where symptoms ease.
            </span>
            <br />
            <Link href="/services/mold-inspection-testing/">
              <strong>
                Get it tested in {city.name} →
              </strong>
            </Link>
          </QaCallout>
        </div>
      </section>

      {/* Mold risks in this city */}
      <section className="block alt" aria-labelledby="risks-h">
        <div className="wrap">
          <span className="eyebrow reveal">Local Risk Map</span>
          <h2 id="risks-h" className="reveal">
            The Mold Risks We See Most in {city.name}
          </h2>
          <RiskCards cards={city.riskCards} cols={2} />
        </div>
      </section>

      {/* Dayton-only: viral-angle stories + storm response. */}
      <section className="block" aria-labelledby="dayton-stories-h">
        <div className="wrap">
          <span className="eyebrow reveal">Dayton Stories</span>
          <h2 id="dayton-stories-h" className="reveal">
            Dayton&apos;s Mold Stories — Written for Locals
          </h2>
          <div className="grid cols-2" style={{ marginTop: 26 }}>
            <div className="card reveal">
              <h3>
                The 2019 tornadoes are still growing mold in Dayton attics
              </h3>
              <p>
                Months after the 2019 Memorial Day tornadoes, Dayton
                homeowners were still discovering attic mold as insurance
                disputes dragged on (Dayton Daily News, 2019). Why storm
                damage hides, and what to check in your attic now.
              </p>
              <Link className="more" href="/stories/tornado-mold-dayton/">
                Read the story <Icon name="arrow" />
              </Link>
            </div>
            <div className="card reveal" data-delay="1">
              <h3>
                Why Dayton basements flood: from the 1913 flood to the Miami
                Conservancy District
              </h3>
              <p>
                After the 1913 Great Flood, Dayton invented modern flood
                control — but basements still flood. What the floodplain
                means for your home, and the warning signs to watch for.
              </p>
              <Link className="more" href="/stories/dayton-flood-history/">
                Read the story <Icon name="arrow" />
              </Link>
            </div>
            <div className="card reveal" data-delay="2">
              <h3>Montgomery County storm response: 48-hour action plan</h3>
              <p>
                Built from a verified June 7, 2026 NOAA flash-flood event in
                Montgomery County — your 24–72 hour mold checklist,
                insurance guidance, and a free mold triage.
              </p>
              <Link className="more" href="/storm/montgomery-county/">
                See the action plan <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dayton's ten towns */}
      <section className="block alt" aria-labelledby="metro-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Metro Around Dayton</span>
          <h2 id="metro-h" className="reveal">
            Dayton&apos;s Ten Towns, One Metro
          </h2>
          <p className="lede reveal">
            Dayton is the hub, but the metro is ten towns — and no two
            get mold the same way. The city itself is the oldest
            housing in the valley, roughly three-quarters of homes
            built before 1980, many downtown and inner neighborhoods
            before 1950. The towns around it split the risk ten ways:
            age, storms, rivers, rentals, and one generation of houses
            aging into its first failures all at once.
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
            lowest, darkest, least-visited part of the house. Every
            town page carries the same certified process — free
            inspection, transparent pricing, photo-documented work —
            but each one starts from its own water story, not a metro
            average.
          </p>
        </div>
      </section>

      {/* Nearby towns */}
      <section className="block" aria-labelledby="towns-h">
        <div className="wrap">
          <span className="eyebrow reveal">Nearby Communities</span>
          <h2 id="towns-h" className="reveal">
            Towns We Serve Around {city.name}
          </h2>
          <p className="lede reveal">
            Each town has its own page with local detail. Click through for
            town-specific mold risks and pricing.
          </p>
          <Pills
            items={towns.map((t) => ({
              href: `/${state.slug}/${city.slug}/${t.slug}/`,
              label: t.name,
            }))}
          />
        </div>
      </section>

      {/* Services strip — city-scoped: links to service-in-city pages */}
      <ServicesStrip
        eyebrow="Our Services"
        title={`Mold Services in ${city.name}`}
        lede="Attic, basement, crawl space, black mold, and inspection — all five available city-wide, same protocol on every job."
        hrefFor={(serviceSlug) => `/${state.slug}/${city.slug}/${serviceSlug}/`}
        alt
      />

      {/* Dayton's storm history */}
      <section className="block" aria-labelledby="storm-history-h">
        <div className="wrap">
          <span className="eyebrow reveal">Why Dayton Floods and Blows</span>
          <h2 id="storm-history-h" className="reveal">
            Dayton&apos;s Storm History Is a Mold History
          </h2>
          <p className="lede reveal">
            Dayton sits where four rivers meet — the Great Miami, the
            Stillwater, the Mad River, and Wolf Creek within about a
            mile of downtown — and most of downtown lies in the
            river&apos;s natural flood plain. That geography wrote the
            city&apos;s two great disaster stories, and both of them
            are still growing mold.
          </p>
          <p className="reveal">
            The first is the Great Dayton Flood of March 21–26, 1913:
            8–11 inches of rain in three days on saturated soil, more
            than 90% of it running off, levees failing, downtown under
            up to 20 feet of water, 14 square miles inundated, and
            about 20,000 homes destroyed. An estimated 360 people died
            across the flood zone, about 123 of them in Dayton itself,
            and damage topped $100 million in 1913 dollars. Earlier
            major floods — 1805, 1828, 1847, 1866, 1898 — had warned
            the city for a century. The answer was the Miami
            Conservancy District: five dry dams, 43 miles of levees,
            and channel improvements built 1918–1922 for over $32
            million, which has protected Dayton from a repeat of 1913
            more than 1,500 times.
          </p>
          <p className="reveal">
            The second is the Memorial Day 2019 tornado outbreak: 15
            tornadoes across western Ohio with winds to about 165 mph,
            hardest hit in Trotwood, Harrison Township, Dayton&apos;s
            Old North Dayton, Beavercreek, and Brookville. In
            Montgomery County alone, 631 homes were left unlivable —
            211 destroyed and 420 with major damage. Dayton lost 39
            homes destroyed, 33 of them in Old North Dayton, plus 95
            with major damage; Trotwood lost 33 destroyed and 98
            unlivable; Brookville 39 destroyed and 42 unlivable;
            Harrison Township 84 destroyed, 34 of them in Northridge.
            About 70,000 homes lost power, and 3,500–4,000 homes,
            schools, and businesses were damaged or destroyed across
            the Miami Valley. Roof damage at that scale is a
            mold-remediation demand driver that runs for years — the
            attic mold in our tornado story was still being discovered
            months later.
          </p>
          <p className="reveal">
            And the storms have not stopped. On June 7, 2026, isolated
            thunderstorms dropped locally heavy rain on Montgomery
            County in the late afternoon and early evening; several
            cars were stuck in high water at the Bethany Village
            community, with $3,000 in reported property damage (NOAA
            Storm Events Database). In May 2026, Dayton recorded 6.73
            inches of rain in days against a typical May total of
            about 4 inches, and the Great Miami River hit about 30
            feet, closing Miami Valley walking paths and canoe
            rentals. In September 2026, parts of Dayton saw up to 6
            inches of rain in hours — flash flooding that shattered a
            basement window and sent water rushing in. The river system
            was never designed to prevent those floods, and the EPA&apos;s
            24–48 hour clock starts ticking the moment the water
            touches drywall.{" "}
            <Link className="more" href="/stories/dayton-flood-history/">
              Why Dayton basements still flood <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/stories/tornado-mold-dayton/">
              The 2019 tornadoes and Dayton attic mold{" "}
              <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      {/* Dayton's neighborhoods */}
      <section className="block alt" aria-labelledby="neighborhoods-h">
        <div className="wrap">
          <span className="eyebrow reveal">Where We Work in Dayton</span>
          <h2 id="neighborhoods-h" className="reveal">
            Dayton&apos;s Neighborhoods — Old Houses, Real Names
          </h2>
          <p className="lede reveal">
            Dayton&apos;s housing stock is old in a way the suburbs
            are not: roughly three-quarters of homes were built before
            1980, with many downtown and inner neighborhoods dating
            before 1950 — the 2000 Census put it at 94.6% pre-1980,
            with 34.1% pre-1940. Older roofs, aging plumbing, and
            decades of small unrepaired leaks make hidden mold common,
            especially in the city&apos;s brick duplexes and rental
            stock.
          </p>
          <p className="reveal">
            The names on the map: Oregon District, South Park, Grafton
            Hill, Belmont, Five Oaks, Downtown Dayton, Wright-Dunbar,
            McPherson Town, Dayton View Triangle, Old North Dayton,
            North Riverdale, Hillcrest, Westwood, Edgemont, Carillon,
            Linden Heights, Twin Towers, University Park, Shroyer
            Park, Eastern Hills, Burkhardt, DeWeese, Fairview, College
            Hill, Cornell Heights, Wesleyan Hill, Santa Clara, Madden
            Hills, Pineview, Walnut Hills, Miami Chapel, Lakeview,
            Patterson Park, Forest Ridge and Quail Hollow, Kittyhawk,
            Northridge Estates, Mount Vernon, Old Dayton View, Webster
            Station, McCook Field, Northern Hills, Eastmont, Midtown,
            Wolf Creek, and Fairlane. The historic districts —
            Oregon District, South Park, Grafton Hill, Wright-Dunbar,
            McPherson Town — carry the pre-war housing where the
            oldest moisture problems hide behind the oldest walls.
          </p>
          <p className="reveal">
            Just south of the city line, Oakwood tells the same story
            from the other side: an older inner-ring suburb where the
            majority of homes were built before World War II, which
            rose in desirability after the 1913 flood because of its
            higher elevation — and whose 400-home Schantz Park
            neighborhood is listed on the National Register of
            Historic Places. Elevation helped Oakwood in 1913; it does
            nothing about a 1950s pipe in 2026.
          </p>
        </div>
      </section>

      {/* How every Dayton job works */}
      <section className="block" aria-labelledby="process-h">
        <div className="wrap">
          <span className="eyebrow reveal">How It Works</span>
          <h2 id="process-h" className="reveal">
            How Every Dayton Job Works: Six Steps, Same Protocol
          </h2>
          <p className="lede reveal">
            Every job in Dayton follows the same documented six-step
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

      {/* What a Dayton job costs */}
      <section className="block alt" aria-labelledby="cost-h">
        <div className="wrap">
          <span className="eyebrow reveal">Transparent Pricing</span>
          <h2 id="cost-h" className="reveal">
            What a Dayton Mold Job Costs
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
            100 square feet runs $3,500–$6,000. A finished basement
            runs $3,000–$10,000 or more, and flooding-related jobs in
            finished basements run higher still, often $6,000–$15,000.
            Sump pump installation adds $1,000 to $2,500 if the
            moisture source needs fixing.
          </p>
          <p className="reveal">
            <strong>Black mold:</strong> a small remediation under 10
            square feet runs $500–$1,500; a moderate remediation of
            10–100 square feet runs $1,500–$3,500; a large or
            multi-room remediation runs $3,500–$8,000 or more.
            Whole-house contamination after major water damage can run
            $10,000 to $30,000. <strong>Crawl space mold:</strong> a
            localized remediation under 100 square feet runs
            $500–$1,500, and a sealed 20-mil vapor barrier runs
            $1,500–$4,000 depending on size. What moves the price on
            any Dayton job: the affected area, the location, whether
            the moisture source needs fixing, how much finished
            material must come out, and whether verification testing
            is included. Any quote that ignores the water source
            should be treated with suspicion.
          </p>
          <p className="disclaimer reveal">
            Ranges: published national market data plus the pillar
            pages on this site. Dayton pricing is confirmed at your
            free inspection — no obligation, written quote.
          </p>
        </div>
      </section>

      {/* Cost estimator */}
      <section className="block" aria-labelledby="est-h">
        <div className="wrap">
          <span className="eyebrow reveal">Transparent Pricing</span>
          <h2 id="est-h" className="reveal">
            Estimate Your {city.name} Mold Job
          </h2>
          <p className="lede reveal">
            Real 2026 national ranges (HomeAdvisor), scoped to your area and
            severity. A free inspection gives the exact written quote.
          </p>
          <div style={{ marginTop: 24, maxWidth: 720 }} id="city-estimator">
            <CostEstimator />
          </div>
          <p className="disclaimer reveal" style={{ maxWidth: 720 }}>
            Ranges: HomeAdvisor 2026 national data. {city.name} pricing
            confirmed at your free inspection.
          </p>
        </div>
      </section>

      {/* City FAQ */}
      <section className="block alt" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">{city.name} Questions</span>
          <h2 id="faq-h" className="reveal">
            Mold Questions {city.name} Homeowners Ask
          </h2>
          <div className="reveal" style={{ marginTop: 24, maxWidth: 860 }}>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title={`Free Mold Inspection in ${city.name}`}
        sub="No obligation. We'll find the mold, scope the job, and give you a written quote — free."
      />
    </>
  );
}
