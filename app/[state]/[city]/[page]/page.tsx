import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig, services } from "@/lib/site-config";
import {
  getState,
  getCity,
  getTown,
  listPilotParams,
  listStates,
  listCities,
} from "@/data";
import {
  JsonLd,
  serviceSchema,
  faqJsonLd,
  howToSchema,
  speakableSchema,
} from "@/lib/schema";
import { pillars } from "@/content/pillars";
import { PILLAR_IMAGES } from "@/lib/before-after-images";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  HubHero,
  QaCallout,
  ServicesStrip,
  RiskCards,
} from "@/components/hub";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import { townFaqs } from "@/content/hub-faqs";

export const revalidate = 3600;

/**
 * DISAMBIGUATION ROUTE, /{state}/{city}/{page}
 * - `page` matches a service slug → Service-in-City page
 *   (keyword: "{service} in {city}", pillar modules + city data).
 * - `page` matches a town slug → Town page.
 * - otherwise → notFound().
 */
export async function generateStaticParams() {
  const params: { state: string; city: string; page: string }[] = [];
  for (const st of listStates()) {
    for (const c of listCities(st.slug)) {
      for (const s of services) {
        params.push({ state: st.slug, city: c.slug, page: s.slug });
      }
    }
  }
  for (const p of listPilotParams()) {
    params.push({ state: p.state, city: p.city, page: p.page });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string; page: string }>;
}): Promise<Metadata> {
  const { state: sSlug, city: cSlug, page: pSlug } = await params;
  const state = getState(sSlug);
  const city = getCity(sSlug, cSlug);
  if (!state || !city) return {};
  const base = `${siteConfig.siteUrl}/${sSlug}/${cSlug}/${pSlug}/`;

  if (pillars[pSlug]) {
    const pillar = pillars[pSlug];
    return {
      title: `${pillar.name} in ${city.name}, ${state.name}`,
      description: `${pillar.name} in ${city.name}, ${state.name}: certified local specialists, inspections, transparent 2026 pricing.`,
      alternates: { canonical: base },
    };
  }
  const town = getTown(sSlug, cSlug, pSlug);
  if (town) {
    return {
      title: town.metaTitle,
      description: town.metaDescription,
      alternates: { canonical: base },
    };
  }
  return {};
}

type Params = { state: string; city: string; page: string };

export default async function DisambiguationPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { state: sSlug, city: cSlug, page: pSlug } = await params;
  const state = getState(sSlug);
  const city = getCity(sSlug, cSlug);
  if (!state || !city) notFound();

  // Service slugs win the disambiguation.
  if (pillars[pSlug]) {
    return <ServiceInCity state={state} city={city} serviceSlug={pSlug} />;
  }
  const town = getTown(sSlug, cSlug, pSlug);
  if (town) {
    return <TownPage state={state} city={city} town={town} />;
  }
  notFound();
}

// ── Service-in-City ──────────────────────────────────────────

function ServiceInCity({
  state,
  city,
  serviceSlug,
}: {
  state: NonNullable<ReturnType<typeof getState>>;
  city: NonNullable<ReturnType<typeof getCity>>;
  serviceSlug: string;
}) {
  const pillar = pillars[serviceSlug];
  const url = `${siteConfig.siteUrl}/${state.slug}/${city.slug}/${serviceSlug}/`;
  const siblings = services.filter((s) => s.slug !== serviceSlug);
  // Local-intent FAQs (audit 2026-12-25): the national pillar page carries
  // the full guide; this page answers Dayton booking/coverage questions so
  // the two pages do not cannibalise each other with duplicate text.
  const localFaqs = [
    {
      q: `Do you offer ${pillar.name.toLowerCase()} in ${city.name}, ${state.name}?`,
      aHtml: `Yes. ${siteConfig.brandName} connects ${city.name} homeowners with certified local mold specialists serving ${city.name} and the surrounding Miami Valley communities, including ${city.neighborhoods.slice(0, 3).join(", ")}. Call ${siteConfig.phoneDisplay} to book an inspection.`,
    },
    {
      q: `Why is ${pillar.name.toLowerCase()} common in ${city.name} homes?`,
      aHtml: `${city.moldStory}`,
    },
    {
      q: `How much does ${pillar.name.toLowerCase()} cost in ${city.name}?`,
      aHtml: `Cost depends on the size of the affected area and severity. Published 2026 ranges are on our <a href="/services/mold-removal-cost/">mold removal cost guide</a>; your exact price comes from a written quote after an inspection visit, agreed before work begins.`,
    },
    {
      q: `What happens during a ${pillar.name.toLowerCase()} job in ${city.name}?`,
      aHtml: `The partner specialist follows a documented protocol: ${pillar.processSteps.map((st) => st.name.toLowerCase()).join(", ")}. The moisture source is fixed as part of the job so the mold does not return.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: `${pillar.name} in ${city.name}, ${state.name}`,
            description: `${pillar.metaDescription} Serving ${city.name} and the surrounding Miami Valley communities.`,
            url,
            areaServed: [city.name, state.name],
          }),
          faqJsonLd(localFaqs),
          howToSchema({
            name: `${pillar.name} in ${city.name}: Our Process`,
            steps: pillar.processSteps,
            url,
          }),
          speakableSchema({ url, cssSelectors: [".speakable"] }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: state.name, href: `/${state.slug}/` },
          { name: city.name, href: `/${state.slug}/${city.slug}/` },
          { name: `${pillar.name} in ${city.name}` },
        ]}
      />

      <HubHero
        h1={`${pillar.name} in ${city.name}, ${state.name}`}
        answer={`${pillar.name} in ${city.name}, ${state.name} by certified local specialists. ${city.heroAnswer}`}
      />

      {/* Before/after photo, AI illustration, honestly labeled */}
      {PILLAR_IMAGES[pillar.slug] && (
        <section className="block" aria-label={`${pillar.name} before and after`}>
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
                  src={PILLAR_IMAGES[pillar.slug].src}
                  alt={PILLAR_IMAGES[pillar.slug].alt}
                  width={1920}
                  height={1280}
                  loading="lazy"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
                <span className="ba-tag before">BEFORE</span>
                <span className="ba-tag after">AFTER</span>
              </div>
              <p className="src-note" style={{ marginTop: 10 }}>
                AI-generated illustration of {pillar.name.toLowerCase()},
                before and after. Illustrative image, not a photo of a real
                job.
              </p>
            </figure>
          </div>
        </section>
      )}

      {/* City context */}
      <section className="block" aria-labelledby="local-h">
        <div className="wrap">
          <span className="eyebrow reveal">
            {city.name}, {state.name}
          </span>
          <h2 id="local-h" className="reveal">
            {pillar.name} for {city.name} Homes
          </h2>
          <p className="lede reveal">{city.moldStory}</p>
          <QaCallout q={`Do you offer ${pillar.name.toLowerCase()} in ${city.name}?`}>
            Yes. We connect you with a certified local specialist serving {city.name}. Every job follows a documented protocol: containment, removal, treatment, moisture fix, verification, with a written quote agreed before work begins.{" "}<span className="heo">Mold follows water. Find the water, and you&apos;ve found the mold&apos;s address.</span><br /><Link href="#final-cta"><strong>Book your {city.name} inspection →
              </strong>
            </Link>
          </QaCallout>
        </div>
      </section>

      {/* Local intent section (audit 2026-12-25): national pillar carries
          the full guide; this page carries Dayton facts, coverage and
          booking so the pair does not duplicate. */}
      <section className="block alt" aria-label={`${pillar.name} in ${city.name} details`}>
        <div className="wrap">
          <span className="eyebrow reveal">Local Coverage</span>
          <h2 className="reveal">
            {pillar.name} Across {city.name} and the Miami Valley
          </h2>
          {city.climateNote && <p className="lede reveal">{city.climateNote}</p>}
          {city.housingNote && <p className="reveal">{city.housingNote}</p>}
          <div className="grid cols-2" style={{ marginTop: 24 }}>
            {city.riskCards.map((r) => (
              <div key={r.title} className="card reveal">
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
          <h2 className="reveal" style={{ marginTop: 36 }}>
            How a {city.name} Job Runs
          </h2>
          <ol className="reveal" style={{ maxWidth: 860, lineHeight: 1.7 }}>
            {pillar.processSteps.map((st) => (
              <li key={st.name}>
                <strong>{st.name}:</strong> {st.text}
              </li>
            ))}
          </ol>
          <p className="reveal" style={{ marginTop: 18 }}>
            Serving {city.name} neighborhoods including{" "}
            {city.neighborhoods.join(", ")} and nearby Miami Valley towns.
            For causes, signs and national cost ranges, read the full{" "}
            <Link className="more" href={`/services/${pillar.slug}/`}>
              {pillar.name.toLowerCase()} guide <Icon name="arrow" />
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Sibling services in this city (interlinking mesh) */}
      <ServicesStrip
        eyebrow={city.name}
        title={`More Mold Services in ${city.name}`}
        hrefFor={(slug) => `/${state.slug}/${city.slug}/${slug}/`}
        extraCard={
          <div
            className="card reveal"
            data-delay="2"
            style={{
              background: "#0b2b26",
              color: "#eaf5f1",
              borderColor: "#0b2b26",
            }}
          >
            <h3 style={{ color: "#fff" }}>Back to {city.name}</h3>
            <p style={{ color: "#cfe3db" }}>
              See every service, town, and local risk for the {city.name} hub.
            </p>
            <Link
              href={`/${state.slug}/${city.slug}/`}
              style={{ color: "#ffd98a" }}
            >
              <strong>
                {city.name} hub page <Icon name="arrow" />
              </strong>
            </Link>
          </div>
        }
      />

      {/* FAQ */}
      <section className="block alt" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">Questions, Answered</span>
          <h2 id="faq-h" className="reveal">
            {pillar.name} in {city.name}: FAQ
          </h2>
          <div className="reveal" style={{ marginTop: 24, maxWidth: 860 }}>
            <FaqAccordion
              items={localFaqs}
            />
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            <Link className="more" href={`/services/${pillar.slug}/`}>
              Read the full national {pillar.name.toLowerCase()} guide{" "}
              <Icon name="arrow" />
            </Link>
          </p>
          {siblings.length > 0 && (
            <p className="reveal" style={{ marginTop: 6 }}>
              {siblings.slice(0, 2).map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && " · "}
                  <Link
                    className="more"
                    href={`/${state.slug}/${city.slug}/${s.slug}/`}
                  >
                    {s.name} in {city.name} <Icon name="arrow" />
                  </Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>

      <CtaBand
        title={`${pillar.name} Inspection in ${city.name}`}
        sub="We'll help you find the mold, scope the job, and give you a written quote."
      />
    </>
  );
}

// ── Town page ────────────────────────────────────────────────

function TownPage({
  state,
  city,
  town,
}: {
  state: NonNullable<ReturnType<typeof getState>>;
  city: NonNullable<ReturnType<typeof getCity>>;
  town: NonNullable<ReturnType<typeof getTown>>;
}) {
  const url = `${siteConfig.siteUrl}/${state.slug}/${city.slug}/${town.slug}/`;
  const faqs = townFaqs(state, city, town);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: `Mold Removal in ${town.name}, ${state.name}`,
            description: town.metaDescription,
            url,
            areaServed: [town.name, city.name, state.name],
          }),
          faqJsonLd(faqs),
          speakableSchema({ url, cssSelectors: [".speakable"] }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: state.name, href: `/${state.slug}/` },
          { name: city.name, href: `/${state.slug}/${city.slug}/` },
          { name: town.name },
        ]}
      />

      <HubHero h1={`${town.name} Mold Removal`} answer={town.heroAnswer} />

      {/* Hyperlocal intro */}
      <section className="block" aria-labelledby="local-h">
        <div className="wrap">
          <span className="eyebrow reveal">
            {town.name}, {state.name}
          </span>
          <h2 id="local-h" className="reveal">
            Mold in {town.name}: The Local Picture
          </h2>
          {town.intro ? (
            <p className="lede reveal">{town.intro}</p>
          ) : (
            <p className="lede reveal">{town.moldStory}</p>
          )}
          <div className="reveal" style={{ marginTop: 14 }}>
            {town.landmarks.length > 0 && (
              <p style={{ fontSize: 15, color: "var(--muted)" }}>
                <strong>Local landmarks:</strong> {town.landmarks.join(" · ")}
              </p>
            )}
            {town.zips.length > 0 && (
              <p style={{ fontSize: 15, color: "var(--muted)" }}>
                <strong>ZIP codes served:</strong> {town.zips.join(", ")}
              </p>
            )}
          </div>
          <QaCallout q={`Is mold common in ${town.name} homes?`}>
            {town.moldNote ?? town.moldStory} Nationally, an estimated 47–50%
            of US homes have some mold or dampness problem (KFF Health News /
            Harvard; NIH meta-analysis).{" "}
            <span className="heo">
              Mold follows water. Find the water, and you&apos;ve found the
              mold&apos;s address.
            </span>
            <br />
            <Link href="/services/mold-inspection-testing/">
              <strong>
                Not sure? Get it tested <Icon name="arrow" />
              </strong>
            </Link>
          </QaCallout>
        </div>
      </section>

      {/* 3 problem cards */}
      <section className="block alt" aria-labelledby="problems-h">
        <div className="wrap">
          <span className="eyebrow reveal">Watch For These</span>
          <h2 id="problems-h" className="reveal">
            The 3 Mold Problems We See Most in {town.name}
          </h2>
          <RiskCards cards={town.problemCards} cols={3} />
        </div>
      </section>

      {/* Full service menu, links to service-in-city pages */}
      <section className="block" aria-labelledby="services-h">
        <div className="wrap">
          <span className="eyebrow reveal">Full Service Menu</span>
          <h2 id="services-h" className="reveal">
            Every Mold Service, Available in {town.name}
          </h2>
          <p className="lede reveal">
            Same certified protocol on every job: containment, removal,
            treatment, moisture fix, verification.{" "}
            <Link href={`/${state.slug}/${city.slug}/`}>
              See all of {city.name} →
            </Link>
          </p>
          <div className="grid cols-2" style={{ marginTop: 26 }}>
            {services.map((s, i) => (
              <div
                key={s.slug}
                className="card reveal"
                {...(i % 2 > 0 ? { "data-delay": String(i % 2) } : {})}
              >
                <h3>
                  {s.name} in {town.name}
                </h3>
                <p>{s.blurb}</p>
                <Link
                  className="more"
                  href={`/${state.slug}/${city.slug}/${s.slug}/`}
                >
                  {s.shortName} in {town.name} <Icon name="arrow" />
                </Link>
              </div>
            ))}
            <div
              className="card reveal"
              style={{
                background: "#0b2b26",
                color: "#eaf5f1",
                borderColor: "#0b2b26",
              }}
            >
              <h3 style={{ color: "#fff" }}>
                Serving the wider {city.name} area
              </h3>
              <p style={{ color: "#cfe3db" }}>
                {town.name} is one of the Miami Valley communities we cover
                from our {city.name} hub.
              </p>
              <Link
                href={`/${state.slug}/${city.slug}/`}
                style={{ color: "#ffd98a" }}
              >
                <strong>
                  {city.name} hub page <Icon name="arrow" />
                </strong>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Town FAQ */}
      <section className="block alt" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">{town.name} Questions</span>
          <h2 id="faq-h" className="reveal">
            {town.name} Mold Questions, Answered
          </h2>
          <div className="reveal" style={{ marginTop: 24, maxWidth: 860 }}>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title={`Mold Inspection in ${town.name}`}
        sub="We'll help you find the mold, scope the job, and give you a written quote."
      />
    </>
  );
}
