import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { listStormCounties, getStormCounty } from "@/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { TriageTool } from "@/components/TriageTool";
import { Icon } from "@/components/icons";
import {
  JsonLd,
  howToSchema,
  faqJsonLd,
  breadcrumbSchema,
  speakableSchema,
} from "@/lib/schema";

/**
 * Storm Response county page (Workstream F).
 *
 * Renders ONE verified storm event from data/storm-events.json — a file
 * written ONLY by scripts/generate-storm-page.mjs from real NOAA Storm
 * Events Database records (or verified local news). This template never
 * invents events, dates, or damage figures; unknown counties 404.
 */

export const revalidate = 3600;

/**
 * Only counties in data/storm-events.json get pages — anything else 404s
 * cleanly instead of hitting the dynamic-render path.
 */
export const dynamicParams = false;

export async function generateStaticParams() {
  return listStormCounties().map((r) => ({ county: r.countySlug }));
}

type Params = { county: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { county } = await params;
  const r = getStormCounty(county);
  if (!r) return {};
  const place = r.stateAbbr ? `${r.countyName}, ${r.stateAbbr}` : r.countyName;
  return {
    title: `${r.eventType} in ${place} — 48-Hour Mold Action Plan | ${siteConfig.brandName}`,
    description: `A ${r.eventType.toLowerCase()} hit ${place} on ${formatDate(r.eventDate)}. What to do in the first 24–72 hours so it doesn't become a mold problem — EPA-anchored checklist, insurance guidance, and a free mold triage.`,
    alternates: { canonical: `${siteConfig.siteUrl}/storm/${r.countySlug}/` },
  };
}

function formatDate(iso: string): string {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** EPA-anchored 24–72h checklist. Generic and honest — no invented deadlines. */
const CHECKLIST: { name: string; text: string }[] = [
  {
    name: "Safety first — don't enter standing water",
    text: "Turn off electricity at the breaker if water reached outlets or wiring. Never wade through floodwater you can't see the bottom of — it hides debris, chemicals, and live electrical hazards. Wear waterproof boots, gloves, and an N95 respirator before any cleanup.",
  },
  {
    name: "Document damage before you touch anything",
    text: "Photograph and video every room, wall, appliance, and waterline before cleanup begins. Your insurer needs 'before' evidence — once it's cleaned, that proof is gone. Save receipts for every emergency expense.",
  },
  {
    name: "Get the water out fast",
    text: "Pump, wet-vac, or mop out standing water the same day. Move soaked rugs, furniture, and boxes outside or to a dry area. Open windows and doors if the outside air is drier than inside.",
  },
  {
    name: "Dry everything within 24–48 hours (the EPA rule)",
    text: "Run dehumidifiers and fans continuously. The EPA warns mold can begin growing in 24–48 hours — the clock starts when the water stops. Carpet, drywall, and insulation that can't dry in that window must be cut out and discarded.",
  },
  {
    name: "Clean and disinfect — floodwater is contaminated",
    text: "Floodwater carries sewage, chemicals, and bacteria. Scrub hard non-porous surfaces with soap and water, then disinfect. Bleach whitens mold on surfaces but does not make porous materials safe — remove, don't bleach, soaked drywall and carpet.",
  },
  {
    name: "Call your insurer BEFORE remediation starts",
    text: "Notify your insurer promptly — then document everything. Know what's covered: standard homeowners policies typically exclude flood damage, so check your policy (and any separate flood coverage) before paying for remediation out of pocket.",
  },
];

export default async function StormCountyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { county } = await params;
  const r = getStormCounty(county);
  if (!r) notFound();

  const place = r.stateAbbr ? `${r.countyName}, ${r.stateAbbr}` : r.countyName;
  const url = `${siteConfig.siteUrl}/storm/${r.countySlug}/`;
  const eventDate = formatDate(r.eventDate);
  const eventEnd =
    r.eventEndDate && r.eventEndDate !== r.eventDate
      ? ` – ${formatDate(r.eventEndDate)}`
      : "";

  const faqs = [
    {
      q: `My home flooded in ${place} — how fast do I need to act?`,
      aHtml: `<p>The EPA says mold can begin growing within <strong>24–48 hours</strong> of water exposure. That makes the first two days decisive: extract water, run dehumidifiers, and remove porous materials (carpet, drywall, insulation) that can't dry in that window. Waiting a week turns a drying job into a remediation job.</p>`,
    },
    {
      q: "Should I call my insurance company before the mold remediation company?",
      aHtml: `<p><strong>Yes — call your insurer first.</strong> Report the loss promptly, document everything with photos before cleanup, and understand your coverage before authorizing paid work. Standard homeowners policies typically exclude flood damage, so ask specifically whether your policy (or a separate flood policy) covers this event.</p>`,
    },
    {
      q: "Does homeowners insurance cover mold after a flood?",
      aHtml: `<p>Usually only if the mold resulted from a <strong>covered peril</strong> (like a burst pipe) — not from flooding or neglected maintenance, which standard policies typically exclude. Flood damage generally needs separate flood coverage. Check your policy wording and ask your adjuster directly; keep every receipt either way.</p>`,
    },
    {
      q: "Can I just bleach the mold after the water recedes?",
      aHtml: `<p>No — bleach whitens mold on hard surfaces but <strong>does not make soaked porous materials safe</strong>. Drywall, carpet, and insulation that stayed wet more than 48 hours must be removed and discarded; cleaning them is not enough. Floodwater is also contaminated, so hard surfaces need soap, water, and disinfectant — not bleach alone.</p>`,
    },
    {
      q: "How long after a flash flood before mold starts growing?",
      aHtml: `<p>The EPA says mold can begin growing within <strong>24–48 hours</strong> of water exposure — and the clock starts when the water stops, not when you notice the damage. That is why the first two days are decisive: extract the water, run dehumidifiers, and remove porous materials that can't dry in that window. Waiting a week turns a drying job into a remediation job.</p>`,
    },
    {
      q: "My basement flooded but the river never rose — is that a flood claim?",
      aHtml: `<p>Usually your insurer treats it as one anyway. Standard homeowners policies typically <strong>exclude flood damage</strong>, and a basement full of stormwater is generally treated as flood damage even when the river stayed in its banks; sewer backups are often a separate question entirely. The bucket it falls in decides the claim — ask your adjuster exactly where your damage lands, and check whether you carry separate flood coverage, before you pay for remediation out of pocket.</p>`,
    },
    {
      q: "Should I run the HVAC after a flood?",
      aHtml: `<p><strong>Not until the ductwork has been checked.</strong> Floodwater in or near the system, and mold growing in ducts, gets spread through the whole house the first time the HVAC runs — musty air from the vents is often the first sign. If water reached the HVAC or the ductwork, keep the system off and get it assessed before you turn it back on.</p>`,
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          speakableSchema({ url, cssSelectors: [".speakable"] }),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.siteUrl },
            { name: "Storm Response", url: `${siteConfig.siteUrl}/storm/` },
            { name: place, url },
          ]),
          howToSchema({
            name: `24–72 hour mold-prevention checklist after the ${r.eventType.toLowerCase()} in ${place}`,
            steps: CHECKLIST,
            url,
          }),
          faqJsonLd(faqs),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Storm Response", href: "/storm/" },
          { name: place },
        ]}
      />

      {/* ── Hero ── */}
      <section className="block" aria-labelledby="storm-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="eyebrow">Storm Response · Verified event</p>
          <h1 id="storm-h">
            {r.eventType} Hit {place} on {eventDate}
          </h1>
          <blockquote className="speakable" style={{ marginTop: 16 }}>
            {r.eventNarrative
              ? `${r.eventNarrative} `
              : ""}
            The 48-hour clock is running: the EPA says mold can begin growing
            within 24–48 hours of water exposure. Follow the checklist below
            now, and most of it never becomes a mold problem.
          </blockquote>
          <div className="cta-row">
            <a className="btn btn-primary" href={siteConfig.phoneHref}>
              <Icon name="phone" /> {siteConfig.phoneDisplay}
            </a>
            <Link className="btn btn-secondary" href="#checklist">
              24–72h action checklist
            </Link>
          </div>
        </div>
      </section>

      {/* ── Verified event details ── */}
      <section className="block alt" aria-labelledby="event-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">What happened</span>
          <h2 id="event-h">Verified event details</h2>
          <div className="richtext">
            <dl
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(120px,180px) 1fr",
                gap: "10px 18px",
                margin: "20px 0",
              }}
            >
              <dt style={{ fontWeight: 800 }}>Event</dt>
              <dd style={{ margin: 0 }}>{r.eventType}</dd>
              <dt style={{ fontWeight: 800 }}>Date</dt>
              <dd style={{ margin: 0 }}>
                {eventDate}
                {eventEnd}
                {r.eventTimeLabel ? ` (${r.eventTimeLabel})` : ""}
              </dd>
              {r.episodeNarrative && (
                <>
                  <dt style={{ fontWeight: 800 }}>Conditions</dt>
                  <dd style={{ margin: 0 }}>{r.episodeNarrative}</dd>
                </>
              )}
              {r.floodCause && (
                <>
                  <dt style={{ fontWeight: 800 }}>Cause</dt>
                  <dd style={{ margin: 0 }}>{r.floodCause}</dd>
                </>
              )}
              {r.propertyDamage && (
                <>
                  <dt style={{ fontWeight: 800 }}>Reported damage</dt>
                  <dd style={{ margin: 0 }}>{r.propertyDamage} (property)</dd>
                </>
              )}
              {r.reportSource && (
                <>
                  <dt style={{ fontWeight: 800 }}>Reported by</dt>
                  <dd style={{ margin: 0 }}>{r.reportSource}</dd>
                </>
              )}
            </dl>
            <p
              style={{
                fontSize: 14,
                color: "var(--muted)",
                borderTop: "1px solid var(--line)",
                paddingTop: 14,
              }}
            >
              Event data source: {r.sourceName}, retrieved {formatDate(r.retrievedDate)}
              {r.sourceUrl ? (
                <>
                  {" "}·{" "}
                  <a href={r.sourceUrl} rel="noopener noreferrer">
                    source file
                  </a>
                </>
              ) : null}
              . Event details are quoted from the official record — not written
              or embellished by us.
            </p>
          </div>
        </div>
      </section>

      {/* ── 24–72h checklist ── */}
      <section className="block" id="checklist" aria-labelledby="checklist-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Act now</span>
          <h2 id="checklist-h">
            Your 24–72 hour action checklist
          </h2>
          <p className="speakable" style={{ color: "var(--muted)" }}>
            Do these in order. The first 48 hours decide whether this stays a
            drying job or becomes a mold remediation job.
          </p>
          <div className="richtext" style={{ marginTop: 24 }}>
            <ol className="steps">
              {CHECKLIST.map((s, i) => (
                <li key={s.name}>
                  <span className="step-n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <strong>{s.name}</strong>
                    <p style={{ margin: "8px 0 0" }}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Insurance guidance ── */}
      <section className="block alt" aria-labelledby="ins-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Money</span>
          <h2 id="ins-h">Insurance: protect your claim before you clean</h2>
          <div className="richtext">
            <ol className="steps">
              <li>
                <span className="step-n" aria-hidden="true">1</span>
                <div>
                  <strong>Notify your insurer promptly</strong>
                  <p style={{ margin: "8px 0 0" }}>
                    Call as soon as it&apos;s safe. We don&apos;t quote state-specific
                    deadlines because they vary by policy —{" "}
                    <strong>check your policy</strong> and ask your adjuster
                    directly what your reporting window is.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-n" aria-hidden="true">2</span>
                <div>
                  <strong>Document everything</strong>
                  <p style={{ margin: "8px 0 0" }}>
                    Photos of every waterline, damaged item, and room — before
                    and during cleanup. Keep receipts for pumps, dehumidifiers,
                    hotels, and emergency repairs. An undocumented loss is a
                    denied claim waiting to happen.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-n" aria-hidden="true">3</span>
                <div>
                  <strong>Know what flood means for coverage</strong>
                  <p style={{ margin: "8px 0 0" }}>
                    Standard homeowners policies typically <strong>exclude</strong>{" "}
                    flood damage — it usually needs separate flood coverage.
                    Mold from a covered peril (a burst pipe) is treated
                    differently than mold after a flood. Ask your adjuster
                    exactly which bucket your damage falls in.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ── Mold-risk follow-up ── */}
      <section className="block" aria-labelledby="followup-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">After the water&apos;s gone</span>
          <h2 id="followup-h">Mold-risk follow-up: the next 7 days</h2>
          <div className="richtext">
            <p className="speakable">
              Drying the visible water is half the job. Mold grows where you
              can&apos;t see it — watch for these signs over the next week:
            </p>
            <ul>
              <li>
                <strong>Musty smell</strong> that wasn&apos;t there before — if you
                can smell it but can&apos;t see it, it&apos;s behind something
                (baseboards, drywall, under flooring).
              </li>
              <li>
                <strong>Discoloration</strong> creeping up drywall from the
                waterline, or dark spots behind baseboards.
              </li>
              <li>
                <strong>Musty air from vents</strong> the first time the HVAC
                runs after the event — ducts spread spores through the whole
                house.
              </li>
              <li>
                <strong>Warping or soft spots</strong> in floors and lower wall
                sections where water wicked upward.
              </li>
            </ul>
            <p>
              Don&apos;t paint over suspect areas — paint seals mold in, it doesn&apos;t
              kill it. If anything stayed wet more than 48 hours, assume it
              needs removal, not cleaning.
            </p>
          </div>
        </div>
      </section>

      {/* ── Why floodwater means mold ── */}
      <section className="block alt" aria-labelledby="why-mold-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">The science</span>
          <h2 id="why-mold-h">Why Floodwater Means Mold, Not Just Mess</h2>
          <div className="richtext">
            <p className="speakable">
              Floodwater is not clean water. It carries sewage,
              chemicals, and bacteria — and it soaks the materials
              mold eats: drywall, carpet, insulation, wood. The
              EPA&apos;s rule is the whole story in one line: mold can
              begin growing within 24–48 hours of water exposure.
            </p>
            <p>
              The clock starts when the water stops, not when you
              notice the damage. A wall that looks dry on the outside
              can be wet inside for days, and mold grows where you
              can&apos;t see it — behind baseboards, inside wall
              cavities, under flooring. That is why the first 48 hours
              decide whether this stays a drying job or becomes a
              remediation job.
            </p>
            <p>
              And bleach is not the answer for soaked porous
              materials. Bleach whitens mold on hard surfaces but does
              not make soaked drywall and carpet safe — those must be
              removed and discarded. Floodwater is contaminated, so
              hard surfaces need soap, water, and disinfectant — not
              bleach alone.
            </p>
          </div>
        </div>
      </section>

      {/* ── The 48-hour clock, hour by hour ── */}
      <section className="block" aria-labelledby="clock-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">The timeline</span>
          <h2 id="clock-h">The 48-Hour Clock, Hour by Hour</h2>
          <div className="richtext">
            <p className="speakable">
              The checklist above is the what. This is the when — the
              same actions, sequenced against the EPA&apos;s 24–48
              hour window.
            </p>
            <ol className="steps">
              <li>
                <span className="step-n" aria-hidden="true">1</span>
                <div>
                  <strong>0–6 hours: safety first, then document</strong>
                  <p style={{ margin: "8px 0 0" }}>
                    Turn off electricity at the breaker if water
                    reached outlets or wiring. Never wade through
                    floodwater you can&apos;t see the bottom of — it
                    hides debris, chemicals, and live electrical
                    hazards. Photograph and video every room, wall,
                    appliance, and waterline before cleanup begins:
                    once it&apos;s cleaned, the &ldquo;before&rdquo;
                    proof is gone. Save receipts for every emergency
                    expense.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-n" aria-hidden="true">2</span>
                <div>
                  <strong>6–24 hours: get the water out, get the air moving</strong>
                  <p style={{ margin: "8px 0 0" }}>
                    Pump, wet-vac, or mop out standing water the same
                    day. Move soaked rugs, furniture, and boxes
                    outside or to a dry area. Open windows and doors
                    if the outside air is drier than inside. Run
                    dehumidifiers and fans continuously — the drying
                    takes longer than the cleaning, so plan for it.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-n" aria-hidden="true">3</span>
                <div>
                  <strong>24–48 hours: cut out what can&apos;t dry</strong>
                  <p style={{ margin: "8px 0 0" }}>
                    Carpet, drywall, and insulation that can&apos;t dry
                    in that window must be cut out and discarded —
                    cleaning them is not enough. This is the step
                    people skip, and it is the step that decides
                    whether mold comes back. If anything stayed wet
                    more than 48 hours, assume it needs removal, not
                    cleaning.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-n" aria-hidden="true">4</span>
                <div>
                  <strong>48–72 hours: inspect what you can&apos;t see</strong>
                  <p style={{ margin: "8px 0 0" }}>
                    Look for discoloration creeping up drywall from
                    the waterline, dark spots behind baseboards,
                    warping or soft spots in floors and lower wall
                    sections, and musty air from vents the first time
                    the HVAC runs. Don&apos;t paint over suspect
                    areas — paint seals mold in, it doesn&apos;t kill
                    it.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ── Where mold hides ── */}
      <section className="block alt" aria-labelledby="hides-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">After the water&apos;s gone</span>
          <h2 id="hides-h">Where Mold Hides After a Flood</h2>
          <div className="richtext">
            <p className="speakable">
              Drying the visible water is half the job. Mold grows
              where you can&apos;t see it — watch for these hiding
              places over the next week:
            </p>
            <ul>
              <li>
                <strong>Behind baseboards and inside wall cavities.</strong>{" "}
                The musty smell with no visible source is the giveaway
                — if you can smell it but can&apos;t see it, it&apos;s
                behind something.
              </li>
              <li>
                <strong>Under flooring and behind carpet edges.</strong>{" "}
                Water wicks upward into floors and lower wall sections;
                warping or soft spots mark where it went.
              </li>
              <li>
                <strong>Inside insulation.</strong> Insulation soaks
                and stays wet long after the room looks dry — and it
                cannot be cleaned back to safe.
              </li>
              <li>
                <strong>In ductwork.</strong> Musty air from vents
                the first time the HVAC runs after the event means
                ducts spread spores through the whole house.
              </li>
            </ul>
            <p>
              That is the moment for a moisture map, not another round
              of mopping. A certified inspection finds the source
              before walls come down — and if there is no mold, we say
              so.
            </p>
          </div>
        </div>
      </section>

      {/* ── Basement, attic, crawl space ── */}
      <section className="block" aria-labelledby="parts-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Room by room</span>
          <h2 id="parts-h">
            The Basement, the Attic, and the Crawl Space After a Flood
          </h2>
          <div className="richtext">
            <p className="speakable">
              One storm hits three parts of the house three different
              ways — and each one grows mold on its own schedule.
            </p>
            <p>
              <strong>The basement</strong> is the lowest point, the
              first to flood, and the last to dry. Groundwater pressure
              pushes water through foundation cracks, cove joints, and
              porous concrete — the most common basement mold engine
              there is — and the sump pump that should have handled it
              sits dead when the power goes out in the same storm that
              caused the flooding. Preparation is the only defense:
              sump pumps with battery backup, sealed foundation
              cracks, and humidity control.
            </p>
            <p>
              <strong>The attic</strong> takes the same storm from
              above. Lifted shingles, cracked flashing, and punctured
              decking let water in slowly — a drip, not a flood — and
              attics are dark, warm in summer, and poorly ventilated
              in many older homes, so moist air trapped against roof
              sheathing condenses on the cold wood with no drying
              cycle. Dayton&apos;s version of this story is the 2019
              tornadoes: months after the storms, homeowners were
              still discovering attic mold as insurance disputes
              dragged on.{" "}
              <Link href="/stories/tornado-mold-dayton/">
                Read the tornado story <Icon name="arrow" />
              </Link>
            </p>
            <p>
              <strong>The crawl space</strong> is the quietest of the
              three. Summer humidity and damp soil keep it wet for
              months, and floodwater that reaches it stays there —
              there is no window to open and no sun to dry it. We
              remediate the mold, then address the moisture with
              encapsulation, drainage correction, and
              dehumidification, because a crawl space that stays damp
              will simply regrow what was removed.
            </p>
          </div>
        </div>
      </section>

      {/* ── What to do with soaked belongings ── */}
      <section className="block alt" aria-labelledby="salvage-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Salvage</span>
          <h2 id="salvage-h">What to Do With Soaked Belongings</h2>
          <div className="richtext">
            <p className="speakable">
              Not everything wet is ruined — but the line between
              salvage and disposal is the 48-hour rule and the
              material.
            </p>
            <p>
              Hard, non-porous items — metal, glass, hard plastic,
              sealed wood — can usually be cleaned: scrub with soap
              and water, then disinfect. Soft, porous items — carpet
              and padding, upholstered furniture, mattresses, drywall,
              insulation — that stayed wet more than 48 hours must be
              removed and discarded. Cleaning them is not enough, and
              bleach whitens the stain while the roots survive
              untouched inside the material.
            </p>
            <p>
              Move soaked rugs, furniture, and boxes outside or to a
              dry area the same day, and keep receipts for everything
              you throw away — your insurer needs the record even for
              what you discarded. Photograph it before it goes: an
              undocumented loss is a denied claim waiting to happen.
            </p>
          </div>
        </div>
      </section>

      {/* ── Montgomery County context (only county with a verified event) ── */}
      {r.countySlug === "montgomery-county" && (
        <section className="block" aria-labelledby="moco-h">
          <div className="wrap" style={{ maxWidth: 860 }}>
            <span className="eyebrow">Dayton context</span>
            <h2 id="moco-h">
              Montgomery County&apos;s Flood Story Didn&apos;t Start on June 7
            </h2>
            <div className="richtext">
              <p className="speakable">
                This page is built from one verified event — the June
                7, 2026 flash flood — but Montgomery County&apos;s
                flood story didn&apos;t start that evening. Dayton
                built the finest flood-control system in America after
                1913, and its basements still flood.
              </p>
              <p>
                The Great Dayton Flood of March 21–26, 1913 put
                downtown Dayton under up to 20 feet of water after
                8–11 inches of rain fell in three days: an estimated
                360 people died, and damage topped $100 million in
                1913 dollars. The answer was the Miami Conservancy
                District — five dry dams, 43 miles of levees, and
                river-channel improvements built 1918–1922 for over
                $32 million — which has protected Dayton from a repeat
                of 1913 more than 1,500 times. It handles river
                flooding, not the localized flash floods and
                stormwater failures that still fill basements.{" "}
                <Link href="/stories/dayton-flood-history/">
                  Why Dayton basements still flood{" "}
                  <Icon name="arrow" />
                </Link>
              </p>
              <p>
                The tornadoes are part of the same story. The Memorial
                Day 2019 outbreak damaged roofs across the county, and
                months later homeowners were still discovering attic
                mold as insurance disputes dragged on — the Dayton
                Daily News reported a Bellbrook resident saying
                &ldquo;people are just now starting to realize we have
                all this mold in our attic.&rdquo; The Ohio Department
                of Insurance received 47 complaints from
                tornado-damaged homeowners; the state sided with
                homeowners in 13.
              </p>
              <p>
                And the recent record keeps adding entries. In May
                2026, Dayton recorded 6.73 inches of rain in days
                against a typical May total of about 4 inches, and the
                Great Miami River hit about 30 feet, closing Miami
                Valley walking paths and canoe rentals. In September
                2026, parts of Dayton saw up to 6 inches of rain in
                hours, and flash flooding shattered a basement window
                and sent water rushing in. The dams hold back the
                river. Nothing holds back groundwater pressure or a
                backed-up floor drain except preparation.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ── Triage tool (embedded, not a dead link) ── */}
      <section className="block alt" aria-labelledby="triage-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Free tool</span>
          <h2 id="triage-h">Mold Emergency Triage: is this a call-a-pro situation?</h2>
          <p style={{ color: "var(--muted)" }}>
            Answer a few questions about what you&apos;re seeing — you&apos;ll get an
            honest GREEN / YELLOW / RED verdict on how urgent this is.
          </p>
          <div style={{ marginTop: 20 }}>
            <TriageTool />
          </div>
        </div>
      </section>

      {/* ── Related tools ── */}
      <section className="block" aria-labelledby="tools-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Keep going</span>
          <h2 id="tools-h">Plan the next 14 days</h2>
          <div className="cta-row">
            <Link className="btn btn-secondary" href="/tools/flood-planner/">
              14-Day Flood Recovery Planner <Icon name="arrow" />
            </Link>
            <Link className="btn btn-secondary" href="/tools/insurance-checker/">
              Insurance Coverage Checker <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="block alt" aria-labelledby="faq-h">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Questions</span>
          <h2 id="faq-h">Storm and mold FAQs</h2>
          <div style={{ marginTop: 16 }}>
            {faqs.map((f) => (
              <div className="qa-callout" key={f.q}>
                <p className="q">{f.q}</p>
                <div
                  className="a"
                  dangerouslySetInnerHTML={{ __html: f.aHtml }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Water got in? Don't wait for the smell.`}
        sub={`Free inspection in ${place} — we'll moisture-map the damage and tell you honestly whether it's a drying job or a remediation job.`}
      />
    </>
  );
}
