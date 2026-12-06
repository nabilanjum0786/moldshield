import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mold Myths, Debunked: Black Mold, Bleach, Ozone Machines | ${siteConfig.brandName}`,
  description:
    "Black mold, bleach, ozone machines, mold-resistant paint — what the EPA and CDC actually say about common mold myths, and what to do instead.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/mold-myths/` },
};

const FAQS = [
  {
    question: "Is black mold really dangerous?",
    answer:
      "The mold people call \"black mold\" is usually Stachybotrys chartarum, which can produce mycotoxins. But the CDC's line is that health effects depend on the person's sensitivity, not just the mold type or color — many black-looking molds (like Cladosporium) are nontoxic. Treat any indoor mold as worth fixing; don't panic over color, and don't ignore growth either.",
  },
  {
    question: "Does bleach kill mold?",
    answer:
      "Bleach can kill surface mold on hard, non-porous surfaces like tile or glass, but the EPA does not recommend it as a routine mold cleanup method. On porous materials like drywall or wood, bleach cannot reach the mold's root structures (hyphae) below the surface, and because bleach is mostly water, it can add moisture that feeds deeper growth. Porous materials with mold growth should be removed and replaced.",
  },
  {
    question: "Do ozone machines kill mold?",
    answer:
      "No. The EPA's Guide to Air Cleaners in the Home says to avoid portable air cleaners that intentionally produce ozone, because ozone is a lung irritant. The EPA also notes that air cleaners do not address the cause of mold — a moisture problem must be fixed for mold to stop growing. HEPA filtration, not ozone, is the safe air-cleaning approach.",
  },
  {
    question: "Does mildew-resistant paint prevent mold?",
    answer:
      "Mildew-resistant paint protects the paint film itself from mildew — it does not stop mold from growing behind the wall or on the underlying material. Consumer Reports found nearly all tested paints resist mildew because of added chemicals, but paint is not a remediation method. Clean and remove existing mold first, fix the moisture source, and never paint over active mold.",
  },
  {
    question: "Can I clean up mold myself?",
    answer:
      "For a small area (roughly under 10 square feet) on a hard surface, the EPA says you can generally handle it yourself: scrub with detergent and water, dry the area completely within 24-48 hours, and wear gloves and a mask. Call a professional for larger areas, mold inside walls or HVAC systems, or if anyone in the home has asthma or immune problems.",
  },
  {
    question: "Does a dehumidifier fix a mold problem?",
    answer:
      "A dehumidifier helps with the moisture side — it can hold indoor relative humidity below 60% (ideally 30–50%, per EPA guidance), which slows new growth. But it does not remove existing mold, it does not reach mold inside walls or porous materials, and it does not fix a leak. Think of it as prevention after the real job is done, not a substitute for remediation.",
  },
  {
    question: "Should I get my home tested for mold?",
    answer:
      "Testing is useful for documenting a problem or finding hidden mold — for a real-estate transaction, an insurance claim, or when you can smell mold but can't see it. What testing does not do is tell you whether the mold is dangerous: per the CDC, health effects depend on the exposed person's sensitivity regardless of type. If you can already see the mold and know the moisture source, testing rarely changes what needs to happen next.",
  },
  {
    question: "Can mold come back after remediation?",
    answer:
      "Yes — if the moisture source was not fixed. Mold without a fixed cause always returns, which is why a proper remediation scope either includes the moisture-source repair or documents a referral for it. If a treated spot keeps coming back, the moisture is still there: a leak, drainage, condensation, or a bath fan venting into the attic. Find the water and the mold stops.",
  },
];

export default function MoldMythsPage() {
  const url = `${siteConfig.siteUrl}/guides/mold-myths/`;
  return (
    <>
      <JsonLd
        data={[
          faqPageSchema(FAQS),
          speakableSchema({ url, cssSelectors: [".speakable"] }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides/" },
          { name: "Mold Myths, Debunked" },
        ]}
      />
      <HubHero
        h1="Mold Myths, Debunked"
        answer="The internet is full of confident, wrong mold advice. Every myth below is answered with what the EPA and CDC actually say — with sources — so you can tell the difference between a real fix and a half-fix that wastes your money."
      />

      {/* Myth 1 — black mold */}
      <section className="block" aria-labelledby="myth1">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #1</span>
          <h2 id="myth1" className="reveal">
            "All black mold is toxic black mold"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> any dark patch on your wall is the
              infamous "toxic black mold" that can seriously poison you.
            </p>
            <p>
              <strong>The reality:</strong> the mold known as "black mold" is{" "}
              <em>Stachybotrys chartarum</em>, a greenish-black mold that grows
              in continuously damp places (under sinks, showers, AC ducts) and
              can produce mycotoxins. But color alone tells you nothing. Common
              nontoxic molds like <em>Cladosporium</em> also look black or
              green. The CDC's key honesty line (from its June 2006 report on
              mold and health) is that excessive exposure to
              mold-contaminated materials can cause adverse health effects in
              susceptible persons <strong>regardless of the type of mold</strong>{" "}
              — in other words, effects depend on the person's sensitivity, not
              just the species or its color. The vast majority of molds are not
              hazardous.
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> treat any indoor mold as worth
              fixing, and fix the moisture feeding it. Don't panic over color —
              and don't ignore a growing patch just because it's "not black."
            </blockquote>
            <p>
              See our full breakdown of the common indoor molds in our{" "}
              <Link href="/tools/mold-identifier/">visual mold identifier</Link>{" "}
              and the <Link href="/services/black-mold-removal/">black mold</Link>{" "}
              service page.
            </p>
          </div>
        </div>
      </section>

      {/* Myth 2 — bleach */}
      <section className="block alt" aria-labelledby="myth2">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #2</span>
          <h2 id="myth2" className="reveal">
            "Bleach kills mold"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> spray bleach on mold and the problem
              is gone.
            </p>
            <p>
              <strong>The reality:</strong> the EPA says it plainly: "The use of
              a chemical or biocide that kills organisms such as mold (chlorine
              bleach, for example) is{" "}
              <strong>not recommended as a routine practice during mold cleanup</strong>
              ." Bleach can kill surface mold on hard, non-porous surfaces like
              tile or glass. But mold anchors itself with root-like filaments
              (hyphae) that burrow into porous materials — drywall, wood,
              grout, insulation — where liquid bleach cannot follow. Worse,
              household bleach is roughly 90% water: the chlorine stays on the
              surface and evaporates while the water soaks in, adding the very
              moisture the colony feeds on. The stain fades; the organism
              survives underneath. (
              <a
                href="https://www.epa.gov/mold/should-i-use-bleach-clean-mold"
                rel="noopener noreferrer"
              >
                EPA: Should I use bleach to clean up mold?
              </a>
              )
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> small mold on hard surfaces — scrub
              with detergent and water, then dry completely. Mold on porous
              materials — remove and replace the material. And dead spores are
              still allergenic, so physical removal matters more than chemical
              killing.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Myth 3 — ozone */}
      <section className="block" aria-labelledby="myth3">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #3</span>
          <h2 id="myth3" className="reveal">
            "Ozone machines purify your air and kill mold"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> run an ozone generator and it will
              destroy mold and freshen the air.
            </p>
            <p>
              <strong>The reality:</strong> the EPA's Guide to Air Cleaners in
              the Home instructs homeowners to <strong>avoid</strong> portable
              air cleaners and furnace filters that intentionally produce ozone,
              because ozone is a lung irritant that can trigger coughing, chest
              pain, and asthma. The same guide notes that no portable air
              cleaner solves a mold problem on its own, because "mold is caused
              by a water or moisture problem in the building" — the moisture
              source must be removed for the mold to stop. Ozone levels high
              enough to kill mold are also high enough to damage your lungs and
              building materials. (
              <a
                href="https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home"
                rel="noopener noreferrer"
              >
                EPA: Guide to Air Cleaners in the Home
              </a>
              )
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> for air cleaning during or after
              remediation, use HEPA filtration — it captures airborne spores
              without adding a lung irritant to your air. No machine replaces
              fixing the moisture source.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Myth 4 — paint */}
      <section className="block alt" aria-labelledby="myth4">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #4</span>
          <h2 id="myth4" className="reveal">
            ""Mold-resistant" paint fixes moldy walls"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> coat a moldy wall with mildew-proof
              paint and the mold problem is solved.
            </p>
            <p>
              <strong>The reality:</strong> paints labeled mildew-resistant
              protect the <strong>paint film itself</strong> — the mildewcide
              additives keep mildew from growing on the dried coating. Consumer
              Reports found nearly every paint they tested resisted mildew for
              this reason. But no paint reaches the mold growing inside the
              drywall or framing behind the coating, and painting over active
              mold simply traps it there. It is not a remediation method. (
              <a
                href="https://www.consumerreports.org/cro/news/2015/08/the-claims-on-paint-cans-that-matter-most/index.htm"
                rel="noopener noreferrer"
              >
                Consumer Reports: decoding paint-can claims
              </a>
              )
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> use mildew-resistant paint in
              bathrooms and laundry rooms as a finishing touch <em>after</em>{" "}
              the mold is gone and the moisture is fixed. Never paint over
              existing mold — remove it first, always.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Myth 5 — testing tells you if it's dangerous */}
      <section className="block" aria-labelledby="myth5">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #5</span>
          <h2 id="myth5" className="reveal">
            "A mold test tells you whether it is dangerous"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> send a sample to a lab and the
              result tells you how worried to be.
            </p>
            <p>
              <strong>The reality:</strong> a test can identify the mold type,
              and it can confirm that mold is present where you cannot see it.
              What it cannot do is grade the danger — because the CDC's key
              line is that excessive exposure to mold-contaminated materials
              can cause adverse health effects in susceptible persons{" "}
              <strong>regardless of the type of mold</strong>. Health effects
              depend on the exposed person's sensitivity, not on the species
              on the lab report. A "nontoxic" result does not make a damp,
              moldy bedroom safe for an asthmatic child, and a scary-sounding
              species name does not make a small, dry patch an emergency for
              a healthy adult.
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> testing is most useful for
              documenting a problem — a real-estate transaction, an insurance
              claim — or for finding hidden mold when you can smell it but
              cannot see it. It is not a danger meter. If you can already see
              the mold and know the moisture source, testing rarely changes
              what needs to happen next: remove the mold, fix the moisture,
              verify the work.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Myth 6 — fogging */}
      <section className="block alt" aria-labelledby="myth6">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #6</span>
          <h2 id="myth6" className="reveal">
            "Dry fogging alone fixes mold"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> fog the house with a treatment and
              the mold is gone — no tearing anything out.
            </p>
            <p>
              <strong>The reality:</strong> dry fogging reaches inaccessible
              areas as a supplement, never as a standalone fix. It does not
              remove dead spores, and dead spores are still allergenic — so
              physical removal matters more than chemical killing. It does
              not remove contaminated porous materials like drywall,
              insulation, or carpet, where mold roots (hyphae) burrow beyond
              the reach of any spray. And it does not fix the moisture source,
              which is the one thing that decides whether the mold comes
              back. A fog-only quote is a spray-and-pray quote: the visible
              stain may fade while the colony survives underneath and the
              leak keeps feeding it.
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> fogging has a place inside a
              proper remediation — as a supplement after containment, removal,
              and HEPA cleaning. As the whole job, it is the most expensive
              way to learn that the mold is still there. Hold any contractor
              to our{" "}
              <Link href="/guides/proper-scope/">
                proper scope-of-work guide
              </Link>{" "}
              and ask where fogging sits in their ten items. If it is the
              only item, walk away.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Myth 7 — dirty homes */}
      <section className="block" aria-labelledby="myth7">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #7</span>
          <h2 id="myth7" className="reveal">
            "Mold only grows in dirty homes"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> mold is a housekeeping problem — clean
              homes do not get it.
            </p>
            <p>
              <strong>The reality:</strong> mold needs three things: moisture,
              a food source, and time. The food source is ordinary building
              material — drywall paper, wood, dust — which exists in every
              home, clean or not. The deciding factor is moisture, and
              moisture does not check your cleaning habits: a roof leak, a
              slow plumbing drip under a slab, a bath fan venting into the
              attic, or condensation on a cold wall will feed mold in the
              tidiest house on the street. In our research we documented that
              an estimated 47–50% of US homes have some mold or dampness
              problem — citing a KFF Health News report quoting Harvard T.H.
              Chan School of Public Health research — which is not the profile
              of a rare housekeeping failure. It is the profile of a common
              housing condition.
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> cleanliness helps — dust is mold
              food, and a clean, dry home is a harder place for mold to start.
              But no amount of cleaning stops a leak. If mold keeps coming
              back in a clean home, the problem is water, not housekeeping.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Myth 8 — can't see it */}
      <section className="block alt" aria-labelledby="myth8">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #8</span>
          <h2 id="myth8" className="reveal">
            "If you can't see it, it's not there"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> no visible mold means no mold problem.
            </p>
            <p>
              <strong>The reality:</strong> most of the mold in a house is
              exactly where you cannot see it — inside wall cavities, under
              flooring, above ceilings, and in ductwork. If you can smell mold
              but cannot see it, it is behind something. That musty, earthy
              smell is volatile compounds the mold releases, and it travels
              through gaps too small to see through. The other giveaway is the
              pattern: symptoms that are worse at home and ease up away from
              home, or a musty smell that returns every humid week in the same
              room.
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> do not tear open walls yourself —
              a moisture meter survey by a professional finds the source
              without demolition guesswork. And do not let a clean-looking
              room overrule your nose: the smell test is your early warning
              system, and it is usually right.
            </blockquote>
            <p>
              See where mold hides, room by room, in our{" "}
              <Link href="/guides/room-by-room/">room-by-room guide</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Myth 9 — dehumidifier */}
      <section className="block" aria-labelledby="myth9">
        <div className="wrap">
          <span className="eyebrow reveal">Myth #9</span>
          <h2 id="myth9" className="reveal">
            "A dehumidifier alone fixes mold"
          </h2>
          <div className="richtext">
            <p>
              <strong>The claim:</strong> put a dehumidifier in the damp room
              and the mold problem is solved.
            </p>
            <p>
              <strong>The reality:</strong> a dehumidifier does one useful
              thing — it pulls moisture out of the air, which can hold indoor
              relative humidity below 60% (ideally 30–50%, per EPA guidance)
              and slow new growth. What it does not do is remove existing mold,
              reach mold inside walls or porous materials, or fix a leak. A
              dehumidifier running next to a dripping pipe is drying the air
              while the pipe keeps wetting the wall. It is prevention, not
              remediation — the right tool for keeping a fixed room dry, and
              the wrong tool for fixing a moldy one.
            </p>
            <blockquote className="speakable">
              <strong>The takeaway:</strong> buy the dehumidifier after the
              remediation, not instead of it. Fix the moisture source, remove
              the mold, verify the work — then let the dehumidifier hold the
              room in the 30–50% range so the problem never comes back.
            </blockquote>
          </div>
        </div>
      </section>

      {/* How to spot the next myth */}
      <section className="block alt" aria-labelledby="spot-myth">
        <div className="wrap">
          <span className="eyebrow reveal">The pattern</span>
          <h2 id="spot-myth" className="reveal">
            How to Spot the Next Mold Myth Yourself
          </h2>
          <div className="richtext">
            <p>
              Every myth on this page shares the same shape: a single product
              or a single test promises to replace the actual job. Bleach,
              paint, ozone, fogging, a dehumidifier, a lab report — each one
              does something real, and each one is sold as if it does
              everything. The test that catches all of them is one question:
              does this fix the moisture source and remove the mold? If the
              answer is no, it is a supplement being sold as a solution.
            </p>
            <p>
              The second tell is the source. The EPA and CDC publish plain,
              free guidance — the EPA's mold pages, the CDC's 2006 review,
              the EPA's Guide to Air Cleaners in the Home — and none of it
              recommends a miracle product. When a claim contradicts the
              agencies or comes only from the company selling the product,
              treat it as a sales pitch until a neutral source confirms it.
              And the third tell is the promise itself: any fix that claims
              to work without removing contaminated porous materials, without
              containment, or without drying is skipping the steps that make
              remediation work. No method works without fixing the moisture
              source first — that is why the EPA's 24–48 hour drying rule
              comes before every product and every technique.
            </p>
          </div>
        </div>
      </section>

      {/* Why half-fixes cost more */}
      <section className="block" aria-labelledby="half-fix-cost">
        <div className="wrap">
          <span className="eyebrow reveal">The bill</span>
          <h2 id="half-fix-cost" className="reveal">
            Why Half-Fixes Cost More Than the Real Job
          </h2>
          <div className="richtext">
            <p>
              Every myth on this page has the same business model: a cheap
              fix now, and the real job later. Bleach whitens the stain and
              the colony survives underneath. Paint traps the growth behind
              the coating. Fogging leaves dead spores that are still
              allergenic, and the moisture source untouched. The spot comes
              back, the homeowner tries the next product, and by the time a
              professional is finally called, the growth has spread further
              into the wall, the porous materials that could once have been
              dried now need removing, and the job is bigger than it would
              have been on day one.
            </p>
            <p>
              The arithmetic is straightforward. Typical residential
              remediation commonly falls in the $1,500–$3,500 range, and
              HomeAdvisor's 2026 data puts the national typical range at
              $1,223–$3,757 — but those figures assume a job scoped once and
              done once. A half-fix followed by a real remediation costs the
              half-fix plus the full job, and a second round of growth often
              means more material removed than the first round would have
              needed. The cheapest quote that skips containment, clearance,
              or the moisture-source repair is the most expensive job you
              will ever buy, because you will pay for it twice.
            </p>
            <p>
              The way out is not a better product — it is a better process.
              A written scope with the ten items in our{" "}
              <Link href="/guides/proper-scope/">
                proper scope-of-work guide
              </Link>
              , a moisture source that gets fixed or referred out, and
              independent clearance testing afterward. That process has no
              miracle in it, which is exactly why it works.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Mold Myths: Quick Answers" />

      <CtaBand
        title="Tried a half-fix that didn't work?"
        sub="Bleach, paint, fogging — if the spot keeps coming back, there's a moisture source hiding somewhere. We'll find it, scope it, and give you a written plan. Free inspection."
      />
    </>
  );
}
