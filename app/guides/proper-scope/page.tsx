import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `What a Proper Mold Remediation Scope Includes | ${siteConfig.brandName}`,
  description:
    "The scope-of-work template: containment, negative air, HEPA, removal vs treatment, moisture-source repair, clearance testing, documentation, warranty. Hold any contractor to this.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/proper-scope/` },
};

const FAQS = [
  {
    question: "What is the difference between mold removal and mold remediation?",
    answer:
      "Removal is just the mold — scrubbed or torn out. Remediation is mold plus the moisture source plus prevention: containment, removal, HEPA treatment, fixing the water problem, and verification. Anyone selling just 'removal' is selling half the job, because mold without a fixed cause always returns.",
  },
  {
    question: "Should remediation include fixing the leak that caused the mold?",
    answer:
      "Yes — a proper scope either includes the moisture-source repair or clearly documents the referral for it. In New York, note that Article 32 legally separates mold remediation from moisture-source repair, so the remediation plan may document the source while a different contractor fixes it. Either way, it must be addressed, not ignored.",
  },
  {
    question: "What is third-party clearance testing?",
    answer:
      "After remediation, someone independent of the crew verifies the job: visual inspection, moisture readings back in normal range, and air or surface samples comparing indoor spore counts to an outdoor baseline. It's the written proof the remediation worked — and what insurers and real-estate transactions ask for.",
  },
  {
    question: "How long should a mold remediation job take?",
    answer:
      "One to three days is typical for a contained residential job; three to ten-plus days for whole-house or extensive work. The drying phase takes longer than the cleaning — a scope that promises same-day everything for a large job is a red flag.",
  },
  {
    question: "What happens if the contractor finds more mold once work starts?",
    answer:
      "That is normal — hidden growth behind a wall or under a floor only shows itself once materials are opened. A proper scope anticipates it with a change-order process: the contractor stops, documents what was found with photos and moisture readings, prices the additional work in writing, and gets your signature before proceeding. You should never be surprised by extra work at the invoice stage.",
  },
  {
    question: "How do I compare two mold remediation quotes?",
    answer:
      "Line them up item by item against the 10-item scope: containment, negative air, HEPA filtration, removal vs. treatment of porous materials, moisture-source repair, clearance testing, photo documentation, timeline, and warranty. A quote that is far cheaper than the others is usually missing one or more of those items — not finding a bargain. The cheapest quote that skips containment is the most expensive job you will ever buy, because you will pay for it twice.",
  },
];

const ITEMS = [
  {
    n: 1,
    name: "Written scope before work begins",
    text: "Rooms or areas to be worked on, quantities of materials to be removed or cleaned, the remediation method for each area, and a fixed price — in writing, signed before anything starts. In Texas this written protocol is a legal requirement (TMARR); everywhere else it's just how professionals operate. No scope, no signature.",
  },
  {
    n: 2,
    name: "Containment",
    text: "The work zone is sealed off with polyethylene barriers so disturbed spores can't migrate into your living space during the job. For larger jobs, containment is built as a full enclosure with a decontamination entry. This is the step that separates professionals from handymen with spray bottles.",
  },
  {
    n: 3,
    name: "Negative air pressure",
    text: "The contained zone is kept at lower air pressure than the surrounding rooms, so air flows in, not out — spores physically cannot drift past the barriers. Air scrubbers exhaust filtered air outside the containment to maintain it.",
  },
  {
    n: 4,
    name: "HEPA filtration and vacuuming",
    text: "HEPA-filtered air scrubbers run inside containment throughout the job, capturing airborne spores down to 0.3 microns. Every surface in the work zone gets HEPA-vacuumed. HEPA captures spores — it doesn't kill them at the source, which is why it's one step in the system, not the whole system.",
  },
  {
    n: 5,
    name: "Removal of porous materials — not just 'treatment'",
    text: "Contaminated porous materials (drywall, insulation, carpet, ceiling tiles) are removed and bagged for disposal — because biocides can't reach mold roots inside them (see the bleach myth). Non-porous surfaces (joists, sheathing, concrete) are mechanically cleaned to the substrate. Beware any quote that only sprays or fogs and calls it done: dry fogging reaches inaccessible areas as a supplement, never as a standalone fix, and it does not remove dead spores or fix the moisture source.",
  },
  {
    n: 6,
    name: "Moisture-source repair — or a documented referral",
    text: "The cause gets fixed: bath vents rerouted outside, plumbing leaks repaired, drainage corrected, ventilation balanced, dehumidifiers installed where needed. Mold without a fixed cause always returns — this step is why proper remediation doesn't. If the source repair is outside the remediator's trade, the scope must name what needs fixing and who should do it.",
  },
  {
    n: 7,
    name: "Third-party clearance testing",
    text: "After the work, an independent party verifies it: visual inspection, moisture readings back in normal range, and spore counts compared against an outdoor baseline — in a written report. The company that did the work should not be the only one grading it, especially on real-estate transactions.",
  },
  {
    n: 8,
    name: "Photo documentation of every stage",
    text: "Before, during, and after — what was found, what was removed, what was repaired. You receive the full set. Photos are your proof for insurers, buyers, and your own future disclosure forms.",
  },
  {
    n: 9,
    name: "Written timeline",
    text: "Start date, key milestones, and completion date in writing. Typical contained jobs run 1–3 days; whole-house jobs 3–10+. The drying phase takes longer than the cleaning — plan for it, and treat 'done today' promises for large jobs as a red flag.",
  },
  {
    n: 10,
    name: "Warranty in writing",
    text: "What exactly is warrantied (the work, not future unrelated leaks), for how long, and what's excluded. Get it in the contract, not in conversation. A contractor confident in their moisture-source diagnosis will put a rework guarantee on it.",
  },
];

export default function ProperScopePage() {
  const url = `${siteConfig.siteUrl}/guides/proper-scope/`;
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
          { name: "Proper Scope of Work" },
        ]}
      />
      <HubHero
        h1="What a Proper Mold Job Includes"
        answer="This is the scope-of-work template to hold any contractor to. Ten items, in order. If a quote skips containment, skips the moisture source, or won't put anything in writing, you now know exactly what you're looking at. Educational guidance — not a contract and not legal advice."
      />

      <section className="block" aria-labelledby="scope">
        <div className="wrap">
          <span className="eyebrow reveal">The template</span>
          <h2 id="scope" className="reveal">
            The 10-Item Scope Checklist
          </h2>
          <div className="richtext">
            <p>
              The industry's professional standard (IICRC S520) describes these
              concepts in technical detail; what follows is a plain-language
              description of what each item means in your home — described
              generally, not quoted from the standard. Any legitimate quote
              should address all ten.
            </p>
            <ol className="steps">
              {ITEMS.map((item) => (
                <li key={item.n} className="reveal">
                  <span className="step-n" aria-hidden="true">
                    {item.n}
                  </span>
                  <div>
                    <strong>{item.name}</strong>
                    <p style={{ margin: "4px 0 0" }}>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="redflags">
        <div className="wrap">
          <span className="eyebrow reveal">Watch for these</span>
          <h2 id="redflags" className="reveal">
            Five Red Flags in a Mold Quote
          </h2>
          <div className="richtext">
            <ul>
              <li>
                <strong>No containment mentioned.</strong> If the plan is "we'll
                just spray and wipe," spores will migrate through your house
                during the job.
              </li>
              <li>
                <strong>Fogging or spraying as the whole job.</strong> Dry
                fogging is a supplement, not a standalone remediation — it
                doesn't remove dead spores and it doesn't fix the moisture
                source.
              </li>
              <li>
                <strong>No mention of the moisture source.</strong> The #1
                predictor of "the mold came back." If the scope doesn't name
                the cause and how it's being fixed or referred out, it's
                incomplete.
              </li>
              <li>
                <strong>Nothing in writing.</strong> Verbal scopes become
                disputes. A professional hands you the written plan before
                work starts.
              </li>
              <li>
                <strong>No clearance or documentation.</strong> No
                post-remediation verification and no photos means you have no
                proof the job worked — and nothing to show an insurer or buyer.
              </li>
            </ul>
            <blockquote className="speakable">
              The bottom line from our remediation-methods research: no method
              works without fixing the moisture source first. That's why the
              EPA's 24–48 hour drying rule comes before every product and every
              technique.
            </blockquote>
            <p>
              Checking licenses too? See{" "}
              <Link href="/guides/state-licensing/">
                which states require a mold license
              </Link>{" "}
              and how to verify any contractor.
            </p>
          </div>
        </div>
      </section>

      {/* How scoping happens */}
      <section className="block alt" aria-labelledby="walkthrough">
        <div className="wrap">
          <span className="eyebrow reveal">Before the quote</span>
          <h2 id="walkthrough" className="reveal">
            How Scoping Actually Happens: The Walk-Through
          </h2>
          <div className="richtext">
            <p>
              A scope of work is not written from a phone call. It is written
              from a walk-through, and the quality of the walk-through decides
              the quality of the scope. Here is what a proper one looks like —
              and what its absence looks like.
            </p>
            <h3>What the remediator should do on site</h3>
            <ul>
              <li>
                <strong>Moisture-meter the affected areas and the rooms around
                them.</strong> Visible growth is the tip of the problem; the
                meter shows how far the wet area extends behind the surface.
                A scope that only covers the visible patch is a scope that
                will grow.
              </li>
              <li>
                <strong>Find the moisture source, not just the mold.</strong>{" "}
                A leak, a drainage problem, condensation, a bath fan venting
                into the attic — the scope must name the cause and say how
                it gets fixed or who fixes it. Mold without a fixed cause
                always returns, which is why this step is the whole point of
                the visit.
              </li>
              <li>
                <strong>Photograph everything.</strong> Before, during, and
                after — what was found, what was removed, what was repaired.
                You receive the full set. Photos are your proof for insurers,
                buyers, and your own future disclosure forms.
              </li>
              <li>
                <strong>Check the spaces you cannot see.</strong> Attic,
                crawl space, the inside of the HVAC system, behind the wall
                where the meter reads wet. If the remediator will not look,
                they cannot scope.
              </li>
            </ul>
            <h3>Signs the walk-through was skipped</h3>
            <p>
              A quote delivered the same day as a five-minute visit. A quote
              with no moisture readings and no photos. A quote that prices
              the visible patch and says nothing about the wall behind it. A
              quote with no mention of the moisture source. Any one of these
              means the scope is a guess — and a guess is what turns into a
              change order, a dispute, or a second remediation six months
              later.
            </p>
          </div>
        </div>
      </section>

      {/* Containment in practice */}
      <section className="block" aria-labelledby="containment-practice">
        <div className="wrap">
          <span className="eyebrow reveal">On the day</span>
          <h2 id="containment-practice" className="reveal">
            Containment in Practice: What You Will See in Your Home
          </h2>
          <div className="richtext">
            <p>
              Containment sounds abstract on paper. In your house it looks
              like this: polyethylene sheeting sealed over doorways and
              openings around the work zone, taped at the edges, with a
              zippered entry the crew uses to get in and out. For larger
              jobs it is a full enclosure with a decontamination entry — a
              small airlock chamber where workers change protective gear so
              spores do not ride out on clothing.
            </p>
            <p>
              Inside the containment, an air scrubber runs the whole time.
              It pulls air through a HEPA filter and exhausts it outside the
              containment, which keeps the work zone at lower air pressure
              than the surrounding rooms — negative air pressure. Air flows
              in, not out, so disturbed spores physically cannot drift past
              the barriers into your living space. You can check it yourself:
              hold a tissue near a small gap at the containment edge and it
              should be pulled inward.
            </p>
            <p>
              The HEPA filtration matters because HEPA captures airborne
              spores down to 0.3 microns — but it does not kill mold at the
              source, which is why it is one step in the system, not the
              whole system. Containment without HEPA is a tent. HEPA
              without containment is a filter in an open room. The two only
              work together, and a scope that lists one without the other is
              incomplete.
            </p>
            <p>
              One practical note: contained work is noisy and disruptive.
              Air scrubbers hum, dehumidifiers run, and the work zone is
              off-limits while the job runs. Plan around it — and if anyone
              in the home has asthma, severe allergies, or a weakened immune
              system, discuss with the remediator whether they should stay
              elsewhere until the work and clearance testing are done.
            </p>
          </div>
        </div>
      </section>

      {/* Drying phase */}
      <section className="block alt" aria-labelledby="drying-phase">
        <div className="wrap">
          <span className="eyebrow reveal">The slow phase</span>
          <h2 id="drying-phase" className="reveal">
            Drying: The Phase Nobody Budgets For
          </h2>
          <div className="richtext">
            <p>
              The cleaning part of a remediation job is fast. The drying part
              is slow — and it is the part that decides whether the job holds.
              The EPA's rule is the clock that governs everything: dry wet
              materials within 24–48 hours, because mold can germinate in
              that window. After remediation, the same logic applies in
              reverse: materials must be verified dry before anything is
              rebuilt over them.
            </p>
            <p>
              In practice, drying means dehumidifiers and air movers running
              for days after the contaminated material is out, with moisture
              readings taken daily until the readings are back in normal
              range. Framing, subfloor, and concrete all hold moisture
              longer than their surfaces suggest — a joist that looks dry can
              still read wet in the middle. Rebuilding over damp framing
              traps the moisture inside the wall, where it feeds the next
              colony invisibly.
            </p>
            <p>
              This is why the timeline in the scope matters and why it should
              not promise same-day everything for a large job. Typical
              contained jobs run 1–3 days; whole-house jobs run 3–10+ days —
              and the drying phase takes longer than the cleaning. A scope
              that promises a large job finished in a day is not efficient;
              it is skipping the drying. Ask the contractor how drying will
              be verified, and who takes the readings.
            </p>
          </div>
        </div>
      </section>

      {/* Verification step by step */}
      <section className="block" aria-labelledby="verification-steps">
        <div className="wrap">
          <span className="eyebrow reveal">The proof</span>
          <h2 id="verification-steps" className="reveal">
            What Verification Means, Step by Step
          </h2>
          <div className="richtext">
            <p>
              Third-party clearance testing is the step that turns a finished
              job into a proven job. It happens after the work, and it is
              done by someone independent of the crew that did the work —
              especially on real-estate transactions, where the company that
              did the work should not be the only one grading it.
            </p>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Visual inspection.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    The verifier walks the work zone looking for remaining
                    visible growth, dust, and debris. Containment comes down
                    only after this passes.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Moisture readings.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Framing, subfloor, and surrounding materials are metered
                    again. Readings must be back in normal range before
                    anything is rebuilt over them.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Air or surface sampling.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Indoor spore counts are compared against an outdoor
                    baseline sample taken the same day. The comparison is the
                    point — indoor air is never sterile, so the question is
                    whether indoor levels look like outdoor levels, not
                    whether they are zero.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  4
                </span>
                <div>
                  <strong>The written report.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    The verifier issues a clearance report in writing. This
                    is the document insurers and real-estate transactions ask
                    for — keep it with the scope, the invoices, and the
                    photos, in one file.
                  </p>
                </div>
              </li>
            </ol>
            <p>
              If clearance fails, the crew returns and re-cleans the failed
              areas, and verification runs again. A failed clearance is not a
              disaster — it is the system working. A job with no clearance
              at all is the disaster, because nobody ever checked.
            </p>
          </div>
        </div>
      </section>

      {/* Change orders */}
      <section className="block alt" aria-labelledby="change-orders">
        <div className="wrap">
          <span className="eyebrow reveal">When the job grows</span>
          <h2 id="change-orders" className="reveal">
            Change Orders: When the Scope Grows Mid-Job
          </h2>
          <div className="richtext">
            <p>
              Hidden growth is the rule, not the exception. Mold behind a
              wall or under a floor only shows itself once materials are
              opened, so a good scope anticipates growth instead of
              pretending it will not happen. The mechanism is the change
              order, and a professional scope states how it works before
              work starts.
            </p>
            <ul>
              <li>
                <strong>Work stops at the surprise.</strong> When the crew
                finds growth beyond the scoped area, they stop, document what
                was found with photos and moisture readings, and price the
                additional work in writing.
              </li>
              <li>
                <strong>You sign before they proceed.</strong> No additional
                work happens on a verbal okay. The change order is a small
                written amendment to the scope: what changes, what it costs,
                and what it adds to the timeline.
              </li>
              <li>
                <strong>The moisture source gets re-checked.</strong> New
                growth usually means a moisture source the walk-through
                missed. The change order should name it and say how it gets
                fixed or referred out.
              </li>
            </ul>
            <p>
              You should never be surprised by extra work at the invoice
              stage. If a contractor presents a final bill far above the
              quoted price with no signed change orders behind it, that is
              not a scope problem — it is a contractor problem. The written
              scope exists precisely to prevent that conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Comparing quotes */}
      <section className="block" aria-labelledby="comparing-quotes">
        <div className="wrap">
          <span className="eyebrow reveal">The decision</span>
          <h2 id="comparing-quotes" className="reveal">
            Comparing Two Quotes Apples to Apples
          </h2>
          <div className="richtext">
            <p>
              Two quotes for the same job can differ by thousands of dollars
              and both be honest — or one can be cheap because it is missing
              half the job. The only way to tell is to line them up item by
              item against the ten-item checklist: written scope, containment,
              negative air, HEPA filtration, removal of porous materials,
              moisture-source repair or referral, third-party clearance,
              photo documentation, written timeline, and warranty in writing.
            </p>
            <p>
              As a rough anchor, typical residential remediation commonly
              falls in the $1,500–$3,500 range, and HomeAdvisor's 2026 data
              puts the national typical range at $1,223–$3,757. A quote far
              below everyone else's is usually missing containment, clearance,
              or the moisture-source repair — the three items that decide
              whether the mold comes back. The cheapest quote that skips
              containment is the most expensive job you will ever buy,
              because you will pay for it twice: once for the cheap job, and
              once for the real one.
            </p>
            <p>
              Ask each contractor the same questions — our{" "}
              <Link href="/tools/interview-kit/">
                contractor interview kit
              </Link>{" "}
              has them ready — and compare the answers, not just the prices.
              Who moisture-metered the rooms around the visible growth? Who
              named the moisture source? Who includes independent clearance?
              The contractor with the best answers is usually the one whose
              quote you can trust, even when it is not the lowest.
            </p>
            <blockquote className="speakable">
              The bottom line from our remediation-methods research: no method
              works without fixing the moisture source first. That is why the
              EPA's 24–48 hour drying rule comes before every product and every
              technique.
            </blockquote>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Scope of Work: Quick Answers" />

      <CtaBand
        title="Get a quote that passes this checklist"
        sub="Free inspection, written 10-item scope, fixed price, photo documentation, and independent clearance. That's the whole job — nothing less."
      />
    </>
  );
}
