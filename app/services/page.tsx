import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig, services } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Icon } from "@/components/icons";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, speakableSchema } from "@/lib/schema";
import { Faq } from "@/components/content";

export const metadata: Metadata = {
  title: `Mold Remediation Services`,
  description:
    "Seven mold remediation specialties: attic, crawl space, basement, black mold, inspection & testing, emergency removal, and costs. Free inspections.",
  alternates: { canonical: `${siteConfig.siteUrl}/services/` },
};

const processSteps = [
  {
    name: "Free inspection and moisture mapping",
    text: "A certified inspector maps the mold and the moisture with meters and thermal imaging, traces the water source, and delivers a written findings report with photos — free, with no obligation.",
  },
  {
    name: "Fixed written quote",
    text: "One itemized quote — inspection, containment, removal, treatment, moisture fix, clearance testing — fixed in writing before work starts and valid for 30 days.",
  },
  {
    name: "Containment under negative air",
    text: "The work zone is sealed with polyethylene barriers and placed under negative-air pressure with HEPA-filtered air scrubbers, so spores cannot reach your living space while we work.",
  },
  {
    name: "Controlled removal and HEPA treatment",
    text: "Contaminated porous materials are cut out and sealed in containment bags on-site. Every remaining surface is HEPA-vacuumed and treated with an EPA-registered antimicrobial, then sealed with a mold-inhibiting encapsulant.",
  },
  {
    name: "Moisture-source repair",
    text: "The leak, drainage failure, or ventilation defect is fixed and quoted as its own line item — the step that makes the fix permanent instead of a pause button.",
  },
  {
    name: "Verification and documentation",
    text: "Post-remediation verification — visual inspection plus optional third-party sampling — confirms clearance. You receive the complete photo log and a written warranty.",
  },
];

const faqs = [
  {
    question: "How much does mold removal cost?",
    answer:
      "Most homeowners pay $1,500 to $3,500 for a typical remediation, with small contained jobs starting around $500 and large multi-room projects reaching $3,500 to $8,000 or more. Whole-house contamination after major water damage can run $10,000 to $30,000. Your free inspection produces an exact written quote — these ranges reflect what most customers actually pay.",
  },
  {
    question: "How long does mold remediation take?",
    answer:
      "Most jobs take one to three days: day one for containment and removal, day two for HEPA treatment and antimicrobial application, with verification on completion. Whole-attic or multi-room jobs with insulation replacement can run four to five days. You will have a firm written schedule before work begins, and most homeowners stay in the house throughout.",
  },
  {
    question: "Can we stay in the house during mold removal?",
    answer:
      "Yes, in nearly all cases. The work zone is sealed under negative-air containment, so spores cannot reach your living space during the job. We only suggest temporary relocation for severe whole-house contamination or when the HVAC system itself is contaminated — and your inspector will tell you honestly if that applies to you.",
  },
  {
    question: "Does homeowners insurance cover mold removal?",
    answer:
      "It depends on the cause, not the room. Insurance typically covers mold that resulted from a sudden covered peril — a burst pipe, storm damage, an appliance hose failure — but excludes mold from long-term moisture, seepage, or maintenance issues. Our inspection documents the moisture source in detail, which is exactly the evidence adjusters need to evaluate the claim.",
  },
  {
    question: "Will the mold come back after remediation?",
    answer:
      "Not if the moisture source is fixed — which is why source repair is step five of our protocol, not an optional add-on. Mold is a moisture problem wearing a mold costume. Jobs that return are almost always jobs where someone treated the mold but left the roof leak, the misrouted bath vent, or the blocked soffits in place.",
  },
  {
    question: "Is the inspection really free?",
    answer:
      "Yes. Visual inspection and moisture mapping are completely free — no trip charge, no obligation. If lab testing is warranted, air or surface samples run $75 to $150 each and we confirm every sample and its exact cost in writing before collecting anything. A free inspection never turns into a surprise invoice.",
  },
];

export default function ServicesIndexPage() {
  const url = `${siteConfig.siteUrl}/services/`;
  return (
    <>
      <JsonLd data={[speakableSchema({ url, cssSelectors: [".speakable"] })]} />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Services" }]}
      />
      <HubHero
        h1="Mold Remediation Services"
        answer="Seven specialties, one certified process: containment, removal, treatment, moisture fix, verification. Every service starts with a free inspection and ends with a written quote — pick your problem area below."
      />
      <section className="block" aria-labelledby="services-h">
        <div className="wrap">
          <span className="eyebrow reveal">What We Do</span>
          <h2 id="services-h" className="reveal">
            Seven Specialties. One Certified Process.
          </h2>
          <div className="grid cols-3" style={{ marginTop: 26 }}>
            {services.map((s, i) => (
              <div
                key={s.slug}
                className="card reveal"
                {...(i % 3 > 0 ? { "data-delay": String(i % 3) } : {})}
              >
                <h3>{s.name}</h3>
                <p>{s.blurb}</p>
                <Link className="more" href={`/services/${s.slug}/`}>
                  {s.name} <Icon name="arrow" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="see-work-h">
        <div className="wrap">
          <span className="eyebrow reveal">What The Work Looks Like</span>
          <h2 id="see-work-h" className="reveal">
            See The Difference Remediation Makes
          </h2>
          <p className="reveal">
            AI-generated illustrations of our three most common jobs. These
            are illustrative images — not photos of our work — so you know
            what proper remediation looks like.
          </p>
          <div className="grid cols-3" style={{ marginTop: 26 }}>
            {[
              {
                src: "/images/before-after/attic-before-after.webp",
                alt: "AI-generated illustration of attic mold remediation, before and after: mold-stained rafters and sagging insulation on the left, clean wood and fresh insulation on the right.",
                name: "Attic Mold Removal",
                href: "/services/attic-mold-removal/",
              },
              {
                src: "/images/before-after/basement-before-after.webp",
                alt: "AI-generated illustration of basement mold remediation, before and after: black mold on concrete block walls and a wet floor on the left, clean dry walls and floor on the right.",
                name: "Basement Mold Removal",
                href: "/services/basement-mold-removal/",
              },
              {
                src: "/images/before-after/crawlspace-before-after.webp",
                alt: "AI-generated illustration of crawl space mold remediation, before and after: moldy floor joists and torn insulation on the left, clean encapsulated crawl space with vapor barrier and dehumidifier on the right.",
                name: "Crawl Space Mold Remediation",
                href: "/services/crawl-space-mold-remediation/",
              },
            ].map((img) => (
              <figure key={img.src} className="reveal" style={{ margin: 0 }}>
                <Link href={img.href}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={1920}
                    height={1280}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: "var(--radius)",
                      display: "block",
                    }}
                  />
                </Link>
                <figcaption style={{ marginTop: 10 }}>
                  <Link className="more" href={img.href}>
                    {img.name} <Icon name="arrow" />
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="reveal" style={{ marginTop: 14 }}>
            <span className="src-note">
              Source: AI-generated illustrations, not photos of real jobs.
            </span>
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="how-it-works-h">
        <div className="wrap">
          <span className="eyebrow reveal">How It Works</span>
          <h2 id="how-it-works-h" className="reveal">
            How Every MoldMelt Job Works
          </h2>
          <p className="reveal">
            Not every mold problem looks the same — attic mold from a roof
            leak, basement mold from foundation seepage, black mold behind
            drywall — but every MoldMelt job follows the same documented
            six-step protocol. The difference between our seven services is
            where the mold is and what feeds it; the process, the containment,
            and the verification are the same on all of them. You receive
            photo documentation at each stage, so you can see exactly what
            was found and what was fixed.
          </p>
          <ol className="steps">
            {processSteps.map((s, i) => (
              <li key={i} className="reveal">
                <span className="step-n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <span className="step-label">Step {i + 1}</span>
                  <strong>{s.name}</strong>
                  <p style={{ margin: "4px 0 0" }}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="block" aria-labelledby="service-details-h">
        <div className="wrap">
          <span className="eyebrow reveal">Service Details</span>
          <h2 id="service-details-h" className="reveal">
            What Each Service Covers
          </h2>

          <article className="card reveal" style={{ marginTop: 18 }}>
            <div className="card-ic">
              <Icon name="shield" />
            </div>
            <h3>Attic Mold Removal</h3>

          <p className="reveal">
            Your attic is the most common place for hidden mold in an
            American home, and most homeowners have no idea it is there.
            Roof leaks, ice dams, bathroom vents exhausting into the attic
            instead of outside, and blocked ventilation feed colonies on
            roof sheathing, rafters, and insulation for months before anyone
            notices a ceiling stain. We contain the attic access under
            negative air, remove contaminated insulation in sealed bags,
            HEPA-vacuum and treat every surface, then fix the moisture
            source — rerouting bath vents through the roof, restoring
            soffit-to-ridge airflow, and sealing attic bypasses. Most
            homeowners pay $1,500 to $3,500 for a moderate attic
            remediation, with small localized jobs from $800 and whole-attic
            projects reaching $7,000 or more. A typical attic takes one to
            three days, and winter is actually an ideal time: ice dams and
            condensation patterns are visible, so the moisture source is
            easier to find.
          </p>
          <p className="reveal">
            <Link className="more" href="/services/attic-mold-removal/">
              Attic Mold Removal <Icon name="arrow" />
            </Link>
          </p>
          </article>
          <article className="card reveal" style={{ marginTop: 18 }}>
            <div className="card-ic">
              <Icon name="drop-shield" />
            </div>
            <h3>Crawl Space Mold Remediation</h3>

          <p className="reveal">
            Damp crawl spaces are mold factories: bare earth constantly
            releases water vapor upward, and without a sealed vapor barrier
            that moisture rises straight into your floor joists — and the
            air in your crawl space reaches your family through gaps around
            plumbing and ductwork. We seal the access under negative-air
            containment, remove debris and contaminated material, HEPA-vacuum
            and treat every joist, beam, and subfloor panel, then fix the
            moisture with a sealed vapor barrier, drainage, and a properly
            sized dehumidifier. A full crawl space remediation typically
            runs $2,000 to $6,000, and full encapsulation — barrier on floor
            and walls, sealed vents, and dehumidification — runs $5,000 to
            $15,000. Most crawl space jobs take two to four days, with
            encapsulation projects running three to five.
          </p>
          <p className="reveal">
            <Link
              className="more"
              href="/services/crawl-space-mold-remediation/"
            >
              Crawl Space Mold Remediation <Icon name="arrow" />
            </Link>
          </p>
          </article>
          <article className="card reveal" style={{ marginTop: 18 }}>
            <div className="card-ic">
              <Icon name="shield" />
            </div>
            <h3>Basement Mold Removal</h3>

          <p className="reveal">
            Foundation seepage, flooding, and high humidity feed basement
            mold — and a basement problem rarely stays in the basement.
            Chronic high humidity and condensation let bare concrete walls
            sweat in summer, and anything over 60% relative humidity is an
            open invitation. We contain the area, cut out contaminated
            drywall and flooring, HEPA-vacuum and treat joists and masonry,
            then fix the water: sump pump installation runs $1,000 to
            $2,500, and an interior French drain system runs $3,000 to
            $7,000. A moderate basement remediation typically costs $1,500
            to $3,500, while a finished basement with drywall and flooring
            removal reaches $3,000 to $10,000 or more. Most basement jobs
            take two to four days, and finished basements needing
            reconstruction take longer. Act within 24 to 48 hours of a water
            event — that is the window the EPA cites for mold beginning to
            grow after water exposure.
          </p>
          <p className="reveal">
            <Link className="more" href="/services/basement-mold-removal/">
              Basement Mold Removal <Icon name="arrow" />
            </Link>
          </p>
          </article>
          <article className="card reveal" style={{ marginTop: 18 }}>
            <div className="card-ic">
              <Icon name="shield" />
            </div>
            <h3>Black Mold Removal</h3>

          <p className="reveal">
            Black mold — Stachybotrys chartarum — is a dark greenish-black
            mold that grows on consistently wet wood and drywall, and it
            gets the headlines. The honest answer is less dramatic than the
            headlines suggest: the CDC states that Stachybotrys should be
            handled like any other indoor mold, and that no test proves a
            link between it and specific symptoms. All molds can trigger
            sneezing, coughing, eye irritation, and asthma flare-ups in
            sensitive people, so treat it seriously and get it removed
            professionally — but do not panic about the color. We use
            certified containment, negative-air pressure, and verified
            clearance, and we never let a homeowner disturb a large patch
            themselves: disturbance releases concentrated spores. A moderate
            black mold remediation typically runs $1,500 to $3,500, most
            jobs take one to three days, and post-remediation clearance
            testing — typically $150 to $500 — confirms the job is done.
          </p>
          <p className="reveal">
            <Link className="more" href="/services/black-mold-removal/">
              Black Mold Removal <Icon name="arrow" />
            </Link>
          </p>
          </article>
          <article className="card reveal" style={{ marginTop: 18 }}>
            <div className="card-ic">
              <Icon name="check" />
            </div>
            <h3>Mold Inspection &amp; Testing</h3>

          <p className="reveal">
            Not sure it is mold? A certified inspection is where every job
            starts — and where a surprising number of jobs end, because if
            your home is clean, we will tell you so plainly, in writing.
            The inspector examines the affected areas with moisture meters
            and thermal imaging, maps every affected area, checks indoor
            humidity and exhaust routing, and hands you a written findings
            report with photos and a written remediation protocol — yours to
            keep, free, with no obligation. Testing earns its keep when mold
            is suspected but hidden, when you are buying or selling a home,
            when health symptoms need answers, or when you need documented
            proof after remediation. Air or surface samples run $75 to $150
            each, most homes need 2 to 4 samples including the outdoor
            control, and a full inspection and sampling package typically
            runs $300 to $800. If you can already see significant mold, the
            CDC&apos;s guidance is straightforward: remove it and fix the
            moisture — testing rarely changes the plan.
          </p>
          <p className="reveal">
            <Link className="more" href="/services/mold-inspection-testing/">
              Mold Inspection &amp; Testing <Icon name="arrow" />
            </Link>
          </p>
          </article>
          <article className="card reveal" style={{ marginTop: 18 }}>
            <div className="card-ic">
              <Icon name="clock" />
            </div>
            <h3>Emergency Mold Removal</h3>

          <p className="reveal">
            Burst pipe, flooding, or sewage backup with mold spreading fast
            — that is when the phone matters most. Our phone is answered
            24/7 by a real person who triages the situation on the call:
            what happened, how much water, what you can see and smell, and
            whether anyone in the home has breathing issues. True
            emergencies — sewage backup, a burst pipe with visible growth,
            active flooding — get same-day priority. Emergency work follows
            the same documented six-step protocol as every other job; the
            difference is speed at the front end, not shortcuts at any step.
            Emergency work is priced the same way as routine work — by the
            job, not by the clock — and the quote is still fixed in writing
            before work starts. Before we arrive, stop the water if you can
            do it safely, do not disturb the mold, do not run the HVAC if
            you suspect contamination, and take photos and video of
            everything for your insurer.
          </p>
          <p className="reveal">
            <Link className="more" href="/services/emergency-mold-removal/">
              Emergency Mold Removal <Icon name="arrow" />
            </Link>
          </p>
          </article>
          <article className="card reveal" style={{ marginTop: 18 }}>
            <div className="card-ic">
              <Icon name="shield" />
            </div>
            <h3>Mold Removal Cost</h3>

          <p className="reveal">
            What mold remediation actually costs depends on three things:
            where the mold is, how big the affected area is, and whether the
            moisture source needs fixing too. Most U.S. homeowners pay
            $1,500 to $3,500 for a typical remediation, with small contained
            jobs from $500 and whole-house projects reaching $10,000 to
            $30,000. The ranges on our cost page come from published 2026
            national data, and our free cost estimator gives a 30-second
            ballpark from the same ranges. But no honest company quotes an
            exact price from a phone description — the free inspection
            exists to measure the area, the materials, and the moisture
            source, and turn them into one fixed written quote, valid for 30
            days, with no obligation.
          </p>
          <p className="reveal">
            <Link className="more" href="/services/mold-removal-cost/">
              Mold Removal Cost <Icon name="arrow" />
            </Link>
          </p>
          </article>
        </div>
      </section>

      <section className="block" aria-labelledby="why-h">
        <div className="wrap">
          <span className="eyebrow reveal">Why MoldMelt</span>
          <h2 id="why-h" className="reveal">
            Why Homeowners Choose MoldMelt
          </h2>
          <p className="reveal">
            A professional service follows a documented protocol, not a
            spray-and-pray visit. If a quote skips containment or clearance
            testing, it is not a professional service — it is a cleanup that
            will call you back. Here is what you get on every MoldMelt job,
            in every room, at every size:
          </p>
          <ul className="reveal">
            <li>
              Free inspection with moisture mapping, thermal imaging, and a
              written findings report with photos — no trip charge, no
              obligation. If your home is clean, we will tell you so.
            </li>
            <li>
              One fixed written quote, itemized line by line — containment,
              removal, treatment, moisture fix, clearance testing — valid
              for 30 days. No work begins until you have approved it.
            </li>
            <li>
              Certified technicians and real containment: polyethylene
              barriers, negative-air pressure, and HEPA-filtered air
              scrubbers on every job, so spores cannot reach your living
              space while we work.
            </li>
            <li>
              The moisture fix included in the plan, quoted as its own line
              item — because remediation without fixing the water source is
              a temporary cleanup, and the second job costs more than the
              first.
            </li>
            <li>
              Photo documentation at every stage, post-remediation
              verification with optional third-party sampling, and a written
              warranty on completion.
            </li>
            <li>
              A real person on the phone 24/7 for emergencies, and honest
              triage: if your situation can safely wait until morning, we
              will tell you that too.
            </li>
          </ul>
        </div>
      </section>

      <section className="block" aria-labelledby="cost-h">
        <div className="wrap">
          <span className="eyebrow reveal">Pricing</span>
          <h2 id="cost-h" className="reveal">
            What Mold Removal Costs by Room
          </h2>
          <p className="reveal">
            The fastest way to budget is by room. These are the 2026
            national ranges published in our cost estimator — the same
            ranges our own quotes are built from. The wide ranges are
            honest: a small surface patch and a whole-house contamination
            are both &ldquo;mold removal&rdquo; but share almost nothing
            else. Size, finished versus unfinished surfaces, accessibility,
            and the moisture fix explain where any given job lands in its
            range.
          </p>
          <figure className="reveal">
            <figcaption>
              Mold remediation cost by area (2026 national ranges)
            </figcaption>
            <table>
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Typical Range</th>
                  <th>What drives it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Attic</td>
                  <td>$1,000 – $4,000</td>
                  <td>Size, insulation replacement, vent rerouting</td>
                </tr>
                <tr>
                  <td>Basement</td>
                  <td>$500 – $3,000</td>
                  <td>Finished vs unfinished, sump and drainage work</td>
                </tr>
                <tr>
                  <td>Bathroom</td>
                  <td>$500 – $1,000</td>
                  <td>Small area; tile and grout usually cleanable</td>
                </tr>
                <tr>
                  <td>Crawl space</td>
                  <td>$500 – $2,000</td>
                  <td>Access height, standing water, encapsulation</td>
                </tr>
                <tr>
                  <td>Behind drywall / walls</td>
                  <td>$1,000 – $20,000</td>
                  <td>Hidden spread; demo and rebuild drive the range</td>
                </tr>
                <tr>
                  <td>HVAC system</td>
                  <td>$3,000 – $10,000</td>
                  <td>Duct cleaning vs full system remediation</td>
                </tr>
                <tr>
                  <td>Whole house</td>
                  <td>$10,000 – $30,000</td>
                  <td>Severe water damage; structural dry-out and rebuild</td>
                </tr>
              </tbody>
            </table>
          </figure>
          <p className="reveal">
            Clearance testing — independent third-party verification after
            the job, typically $150 to $500 — is the cheapest insurance that
            the work actually held. Compare quotes line by line: containment,
            removal, treatment, moisture fix, and clearance testing should
            each appear as its own line, with one fixed total.
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="signs-h">
        <div className="wrap">
          <span className="eyebrow reveal">Warning Signs</span>
          <h2 id="signs-h" className="reveal">
            Signs You Need Mold Remediation
          </h2>
          <p className="reveal">
            Mold rarely announces itself. Any one of these signs justifies a
            free professional inspection — and mold can begin growing within
            24 to 48 hours of water exposure, so the sooner you call after a
            water event, the smaller the job:
          </p>
          <ul className="reveal">
            <li>
              A musty or earthy smell, especially on the upper floor or on
              humid days
            </li>
            <li>
              Dark staining, streaks, or fuzzy patches on sheathing, walls,
              or joists
            </li>
            <li>
              Allergy symptoms — sneezing, itchy eyes, congestion — that ease
              when you leave the house
            </li>
            <li>
              Indoor humidity stuck above 60%, or condensation on windows
              and walls
            </li>
            <li>
              A roof leak repaired in the past without anyone checking the
              attic afterward
            </li>
            <li>
              Insulation that looks compressed, discolored, or matted down
            </li>
            <li>
              Bouncy or sagging floors, or insulation visibly hanging
              between joists at the access hatch
            </li>
            <li>
              Standing water, a failed sump pump, or a sewage backup — always
              an emergency, never a wait-until-Monday job
            </li>
          </ul>
        </div>
      </section>

      <section className="block" aria-labelledby="prevent-h">
        <div className="wrap">
          <span className="eyebrow reveal">After Remediation</span>
          <h2 id="prevent-h" className="reveal">
            Keeping Mold From Coming Back
          </h2>
          <p className="reveal">
            Once the mold is gone, the cheapest mold job is the one that
            never happens. Mold is a moisture problem wearing a mold
            costume, so prevention is really moisture control — and most of
            it costs very little:
          </p>
          <ul className="reveal">
            <li>
              Keep indoor humidity between 30 and 50 percent — the
              EPA&apos;s recommended range. A $15 hygrometer tells you
              exactly where you stand.
            </li>
            <li>
              Fix leaks fast — mold can begin growing within 24 to 48 hours
              of water exposure, so the drip you ignore this weekend is a
              colony next month.
            </li>
            <li>
              Run and maintain a dehumidifier in damp areas, keeping
              humidity under 50% — but remember it prevents new mold, it
              cannot remove mold that is already growing.
            </li>
            <li>
              Vent every bath and kitchen exhaust to the exterior — never
              into the attic — and seal attic air leaks around the hatch,
              can lights, and plumbing penetrations.
            </li>
            <li>
              Service the sump pump before storm season: test it, confirm
              the discharge line flows, and consider a battery backup — a
              failed pump during a storm is one of the most common ways a
              home develops serious hidden mold.
            </li>
            <li>
              After any roof repair, have the attic inspected — leaks leave
              mold behind even after the drip stops.
            </li>
          </ul>
          <p className="reveal">
            Every MoldMelt inspection ends with this same advice, tailored
            to your home: your moisture readings, a humidity assessment,
            and the specific prevention steps for your house. Even a
            &ldquo;no mold found&rdquo; visit ends with a short prevention
            checklist, not a quote — because a clean result is genuinely
            good news, not a failed sales call.
          </p>
        </div>
      </section>

      <Faq items={faqs} heading="Mold Remediation Services — Frequently Asked Questions" />

      <CtaBand
        title="Get Your Free Inspection"
        sub="No obligation. We'll find the mold, scope the job, and give you a written quote — free."
      />
    </>
  );
}
