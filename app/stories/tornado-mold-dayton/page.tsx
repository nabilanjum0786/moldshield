import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `The 2019 Tornadoes Are Still Growing Mold in Dayton Attics | ${siteConfig.brandName}`,
  description:
    "Months after the 2019 Memorial Day tornadoes, Dayton homeowners discovered mold in their attics — and insurance disputes kept repairs waiting. A Dayton story, sourced from local reporting.",
  alternates: { canonical: `${siteConfig.siteUrl}/stories/tornado-mold-dayton/` },
};

const FAQS = [
  {
    question: "Why did mold show up in Dayton attics months after the 2019 tornadoes?",
    answer:
      "The Memorial Day 2019 tornadoes damaged roofs across the Miami Valley. Many roofs were cracked, lifted, or punctured rather than destroyed outright — enough to let rain in slowly. That slow moisture, trapped in a dark attic, is ideal mold conditions. Residents like Bellbrook's Mindi Wynne told the Dayton Daily News months later that 'people are just now starting to realize we have all this mold in our attic.' Delayed discovery after storm damage is normal, not unusual.",
  },
  {
    question: "Did insurance disputes make the mold worse?",
    answer:
      "According to Dayton Daily News reporting via insurancenewsnet, yes — for some homeowners. Teresa Semons of Dayton fought nearly a year over tornado roof damage, and said 'I finally got the rest of the money to remediate the mold' only after the state overturned her insurer's position. The Ohio Department of Insurance received 47 complaints; the state sided with homeowners in 13. While repairs waited, moisture kept working — and mold kept growing.",
  },
  {
    question: "I have roof damage from a past storm. Should I check my attic now?",
    answer:
      "Yes — general guidance: after any significant roof damage, an attic check is worthwhile even years later. Look for dark staining on roof sheathing, musty smells, and damp insulation. Our attic mold removal service page and the mold emergency triage cover what to look for and when to call a professional.",
  },
  {
    question: "How long after a tornado can attic mold show up?",
    answer:
      "Months — that is the normal pattern, not the exception. The Dayton Daily News reported in November 2019, months after the Memorial Day storms, that homeowners were 'just now starting to realize we have all this mold in our attic.' A roof that was cracked, lifted, or punctured lets rain in slowly, and the growth stays hidden in a dark attic until a musty smell, a ceiling stain, or a contractor finds it.",
  },
  {
    question: "My roof was repaired — should I still check the attic?",
    answer:
      "Yes. The repair stops new water; it does not undo the months of slow moisture that came in before the repair, or the growth already in the sheathing and insulation. An attic check traces the path from roof to growth: dark staining on sheathing, musty smells, damp insulation. Our attic inspection is free — if the attic is clean, we say so.",
  },
  {
    question: "What did the state do about the tornado insurance complaints?",
    answer:
      "The Ohio Department of Insurance received 47 complaints from tornado-damaged homeowners, and the state sided with homeowners in 13 cases. Teresa Semons of Dayton fought nearly a year over tornado roof damage; after the state overturned her insurer's position, she said: 'I finally got the rest of the money to remediate the mold.' While repairs waited, moisture kept working — and mold kept growing.",
  },
];

export default function TornadoMoldDaytonPage() {
  const url = `${siteConfig.siteUrl}/stories/tornado-mold-dayton/`;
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
          { name: "Stories", href: "/stories/" },
          { name: "The 2019 Tornadoes and Dayton Attic Mold" },
        ]}
      />
      <HubHero
        h1="The 2019 Tornadoes Are Still Growing Mold in Dayton Attics"
        answer="This is a Dayton story. After the Memorial Day 2019 tornadoes ripped through the Miami Valley, homeowners discovered mold growing in their attics months later — as insurance fights dragged on and damaged roofs kept letting rain in. Reported facts below, sourced to local journalism; brief excerpts quoted for research purposes."
      />

      {/* The discovery — sourced */}
      <section className="block" aria-labelledby="the-discovery">
        <div className="wrap">
          <span className="eyebrow reveal">Dayton-specific · sourced</span>
          <h2 id="the-discovery" className="reveal">
            "People Are Just Now Starting to Realize We Have All This Mold in
            Our Attic"
          </h2>
          <div className="richtext">
            <p>
              The tornado outbreak of Memorial Day 2019 damaged thousands of
              homes across Montgomery County and the surrounding Miami Valley.
              By November 2019, months after the storms, a delayed second wave
              of damage was surfacing. The Dayton Daily News reported that
              Bellbrook resident Mindi Wynne, whose home was tornado-damaged,
              said "people are just now starting to realize we have all this
              mold in our attic." The paper described the situation as a
              continuing aftershock: "The tornado crisis is over but the domino
              effect is continuing." (
              <a
                href="https://insurancenewsnet.com/oarticle/tracking-the-money-how-millions-in-tornado-assistance-is-being-spent"
                rel="noopener noreferrer"
              >
                Dayton Daily News via insurancenewsnet, Nov 2019
              </a>
              )
            </p>
            <p>
              The same investigation found at least 78 houses and condos in
              Montgomery County sitting vacant and deteriorating after the
              tornadoes — so-called "zombie properties" where moisture damage
              went unaddressed for months or longer. (
              <a
                href="https://insurancenewsnet.com/oarticle/zombie-properties-haunt-neighborhoods-after-tornadoes"
                rel="noopener noreferrer"
              >
                Dayton Daily News via insurancenewsnet, Dec 2019
              </a>
              )
            </p>
          </div>
        </div>
      </section>

      {/* Insurance delay — sourced */}
      <section className="block alt" aria-labelledby="insurance-delay">
        <div className="wrap">
          <span className="eyebrow reveal">Dayton-specific · sourced</span>
          <h2 id="insurance-delay" className="reveal">
            While Homeowners Fought Insurers, the Mold Kept Growing
          </h2>
          <div className="richtext">
            <p>
              Tornado roof damage is rarely clean — insurers and homeowners
              disagreed about what was storm damage and what wasn't, and while
              the arguments played out, damaged roofs kept leaking. The Dayton
              Daily News followed Teresa Semons of Dayton, who fought nearly a
              year over tornado roof damage. After the state overturned her
              insurer's position, she said: "I finally got the rest of the
              money to remediate the mold."
            </p>
            <p>
              The Ohio Department of Insurance received 47 complaints from
              tornado-damaged homeowners; the state sided with homeowners in 13
              cases. Every month a roof repair waited was a month of slow
              moisture feeding an attic that the homeowner couldn't see. (
              <a
                href="https://insurancenewsnet.com/oarticle/tornado-recovery-insurance-disputes-continue-to-slow-repairs-for-some-homeowners"
                rel="noopener noreferrer"
              >
                Dayton Daily News via insurancenewsnet, 2020
              </a>
              )
            </p>
            <p>
              <strong>The lesson for any Dayton homeowner:</strong> the clock
              on storm-related mold starts when the roof is damaged, not when
              you notice the stain. If your roof was touched by the 2019 storms
              — or any storm since — and your attic hasn't been checked, the
              check is overdue.
            </p>
          </div>
        </div>
      </section>

      {/* Why months later — general building science */}
      <section className="block" aria-labelledby="why-months-later">
        <div className="wrap">
          <span className="eyebrow reveal">General building science</span>
          <h2 id="why-months-later" className="reveal">
            Why Attic Mold Appears Months After the Storm
          </h2>
          <div className="richtext">
            <p>
              This isn't mysterious — it's building physics, and it explains
              why delayed discovery is the norm rather than the exception:
            </p>
            <ul>
              <li>
                <strong>Tornado wind damage is often partial.</strong> Lifted
                shingles, cracked flashing, and punctured decking let water in
                slowly — a drip, not a flood. Slow leaks are worse for mold
                than obvious ones because they run unnoticed for months.
              </li>
              <li>
                <strong>Attics are mold's ideal climate.</strong> Dark, warm in
                summer, poorly ventilated in many older Miami Valley homes.
                Moist air trapped against roof sheathing condenses on the cold
                wood — steady moisture with no drying cycle.
              </li>
              <li>
                <strong>You can't see it from the driveway.</strong> Nobody
                inspects their attic after a storm. The first sign is usually a
                musty smell, a ceiling stain — or a neighbor's contractor
                finding it during unrelated roof work.
              </li>
              <li>
                <strong>Every humid season accelerates it.</strong> Dayton's
                summers push indoor humidity up (June–August is the demand
                peak); an attic with a slow leak from 2019 gets a fresh growth
                cycle every single summer until the leak is fixed.
              </li>
            </ul>
            <p>
              The fix follows the same logic as the cause: find the moisture
              source (the roof damage), repair it, then remediate the mold. See
              our{" "}
              <Link href="/services/attic-mold-removal/">
                attic mold removal service page
              </Link>{" "}
              for how attic jobs are scoped — and if storm damage is involved,
              our{" "}
              <Link href="/storm/">
                storm response resources
              </Link>{" "}
              cover the first 24–72 hours after any water event.
            </p>
          </div>
        </div>
      </section>

      {/* The night — sourced */}
      <section className="block alt" aria-labelledby="the-night">
        <div className="wrap">
          <span className="eyebrow reveal">Memorial Day 2019 · sourced</span>
          <h2 id="the-night" className="reveal">
            The Night: May 27, 2019
          </h2>
          <div className="richtext">
            <p>
              The outbreak of Memorial Day 2019 was not one tornado.
              Fifteen tornadoes touched down across western Ohio with
              winds to about 165 mph, and the damage ran to 3,500–4,000
              homes, schools, and businesses damaged or destroyed
              across the Miami Valley.
            </p>
            <p>
              The strongest, the EF3, ran from Riverside in Montgomery
              County to Xenia Township in Greene County — a 10-mile
              path at 135–140 mph. The hardest-hit places were
              Trotwood, Harrison Township, Dayton&apos;s Old North
              Dayton, Beavercreek, and Brookville.
            </p>
            <p>
              The county numbers: in Montgomery County alone, 631
              homes were left unlivable — 211 destroyed and 420 with
              major damage. Dayton lost 39 homes destroyed, 33 of them
              in Old North Dayton, plus 95 with major damage; Trotwood
              lost 33 destroyed and 98 unlivable; Brookville 39
              destroyed and 42 unlivable; Harrison Township 84
              destroyed, 34 of them in Northridge. About 70,000 homes
              lost power.
            </p>
            <p>
              Roof damage at that scale is a mold-remediation demand
              driver that runs for years. A roof that is cracked,
              lifted, or punctured rather than destroyed outright lets
              rain in slowly — and the slow leak is worse for mold than
              the obvious one, because it runs unnoticed for months.
            </p>
          </div>
        </div>
      </section>

      {/* Two suburbs, one night — sourced */}
      <section className="block" aria-labelledby="two-suburbs">
        <div className="wrap">
          <span className="eyebrow reveal">Two suburbs, one night · sourced</span>
          <h2 id="two-suburbs" className="reveal">
            Beavercreek&apos;s Roofs, Huber Heights&apos; Breaches
          </h2>
          <div className="richtext">
            <p>
              Beavercreek took the EF3 head-on: the tornado tore roofs
              off hundreds of Beavercreek homes. And the city&apos;s
              first stormwater study in 40 years found $15+ million in
              failing culverts and streams with no dedicated money to
              fix them — the drainage system underneath the storm
              damage was already failing.
            </p>
            <p>
              Huber Heights tells the other half of the story. Half the
              city was built in 1960–1979 by a single developer —
              America&apos;s largest community of brick homes — and a
              2019 tornado left roof breaches still feeding attic mold
              today. The basements behind the brick are 50 years old;
              the roofs above them were breached in one night.
            </p>
            <p>
              Same night, different mechanisms: Beavercreek&apos;s roofs
              came off, Huber Heights&apos; roofs were breached, and in
              both towns the water kept coming in long after the sirens
              stopped.
            </p>
          </div>
        </div>
      </section>

      {/* Zombie properties — sourced */}
      <section className="block alt" aria-labelledby="zombie-properties">
        <div className="wrap">
          <span className="eyebrow reveal">The aftermath · sourced</span>
          <h2 id="zombie-properties" className="reveal">
            The Zombie Properties
          </h2>
          <div className="richtext">
            <p>
              Not every damaged house got repaired. The Dayton Daily
              News investigation found at least 78 houses and condos
              in Montgomery County sitting vacant and deteriorating
              after the tornadoes — so-called &ldquo;zombie
              properties&rdquo; where moisture damage went unaddressed
              for months or longer. (
              <a
                href="https://insurancenewsnet.com/oarticle/zombie-properties-haunt-neighborhoods-after-tornadoes"
                rel="noopener noreferrer"
              >
                Dayton Daily News via insurancenewsnet, Dec 2019
              </a>
              )
            </p>
            <p>
              A vacant house with a breached roof is a mold factory
              with no one watching: no one to notice the musty smell,
              no one to run a dehumidifier, no one to call the insurer.
              The paper described the properties as spreading blight,
              with demolition costs in the hundreds of thousands of tax
              dollars.
            </p>
            <p>
              The lesson for a neighbor is the same as the lesson for
              an owner: a damaged roof next door is not someone
              else&apos;s problem for long. Water does not respect
              property lines, and neither do spores.
            </p>
          </div>
        </div>
      </section>

      {/* The insurance fight, in numbers — sourced */}
      <section className="block" aria-labelledby="insurance-numbers">
        <div className="wrap">
          <span className="eyebrow reveal">The delay · sourced</span>
          <h2 id="insurance-numbers" className="reveal">
            The Insurance Fight, in Numbers
          </h2>
          <div className="richtext">
            <p>
              The mold did not wait for the paperwork, and the
              paperwork did not hurry. Tornado roof damage is rarely
              clean — insurers and homeowners disagreed about what was
              storm damage and what wasn&apos;t, and while the arguments
              played out, damaged roofs kept leaking.
            </p>
            <p>
              The numbers: the Ohio Department of Insurance received
              47 complaints from tornado-damaged homeowners; the state
              sided with homeowners in 13 cases. Teresa Semons of
              Dayton fought nearly a year over tornado roof damage, and
              after the state overturned her insurer&apos;s position
              she said: &ldquo;I finally got the rest of the money to
              remediate the mold.&rdquo;
            </p>
            <p>
              Every month a roof repair waited was a month of slow
              moisture feeding an attic the homeowner couldn&apos;t
              see. The clock on storm-related mold starts when the roof
              is damaged, not when you notice the stain.
            </p>
          </div>
        </div>
      </section>

      {/* Dayton's other tornado history — sourced */}
      <section className="block alt" aria-labelledby="other-history">
        <div className="wrap">
          <span className="eyebrow reveal">It happened before · sourced</span>
          <h2 id="other-history" className="reveal">
            Dayton&apos;s Other Tornado History
          </h2>
          <div className="richtext">
            <p>
              2019 was not Dayton&apos;s first tornado night, and the
              metro&apos;s tornado history is the reason the attic-mold
              pattern keeps repeating.
            </p>
            <p>
              Xenia, the Greene County seat, is the only town in our
              service area hit by two violent tornadoes — the F5 of
              1974 and the F4 of 2000 on nearly the same track — then
              rebuilt both times. The 1974 storm killed 36 people in
              Xenia, one of Ohio&apos;s worst tornado disasters, with
              12 tornadoes touching down that day.
            </p>
            <p>
              Fairborn&apos;s version of the night is the honest
              footnote: the May 27, 2019 EF3 ran Riverside to Xenia
              Township, and Fairborn that night was under a tornado
              warning with radar-indicated rotation over the town —
              not a confirmed touchdown. Fairborn&apos;s Cemex Reserve
              park later received Beavercreek&apos;s tornado yard
              debris. Both are honest Fairborn-adjacent facts; neither
              is Fairborn tornado damage.
            </p>
            <p>
              And not every wind event is a tornado. On June 23, 2016,
              a microburst with straight-line winds up to 80 mph hit
              Springboro&apos;s Settlers Walk neighborhood — Settlers
              Walk Blvd., Stolle Drive, Remick Blvd. — extending
              toward Five Points and Lytle, knocking hardwood trees
              down in one direction. Wind damage that never became a
              &ldquo;tornado story&rdquo; still lifts shingles, opens
              roof valleys, and lets water in for months before anyone
              sees mold in the attic. The mechanism is the same; only
              the label differs.
            </p>
          </div>
        </div>
      </section>

      {/* What to check now — general building science */}
      <section className="block" aria-labelledby="check-now">
        <div className="wrap">
          <span className="eyebrow reveal">The checklist</span>
          <h2 id="check-now" className="reveal">
            What to Check in Your Attic Now
          </h2>
          <div className="richtext">
            <p>
              If your roof was touched by the 2019 storms — or any
              storm since — and your attic hasn&apos;t been checked,
              the check is overdue. Look for these four things:
            </p>
            <ul>
              <li>
                <strong>Dark staining on roof sheathing</strong> — the
                first visible sign of a slow leak.
              </li>
              <li>
                <strong>Musty smells</strong> — if you can smell it
                but can&apos;t see it, it&apos;s behind something.
              </li>
              <li>
                <strong>Damp insulation</strong> — insulation that
                stays wet grows mold and cannot be cleaned back to
                safe.
              </li>
              <li>
                <strong>Lifted shingles, cracked flashing, punctured
                decking</strong> — the damage that lets the water in,
                visible from the roof line.
              </li>
            </ul>
            <p>
              The first sign is usually a musty smell, a ceiling stain
              — or a neighbor&apos;s contractor finding it during
              unrelated roof work. Nobody inspects their attic after a
              storm, which is exactly why the discovery comes months
              later. Check before the next humid season: June–August
              is the demand peak, and an attic with a slow leak gets a
              fresh growth cycle every single summer until the leak is
              fixed.
            </p>
          </div>
        </div>
      </section>

      {/* Why summer restarts the clock — general building science */}
      <section className="block alt" aria-labelledby="summer-clock">
        <div className="wrap">
          <span className="eyebrow reveal">The seasons</span>
          <h2 id="summer-clock" className="reveal">
            Why Summer Keeps Restarting the Clock
          </h2>
          <div className="richtext">
            <p>
              Dayton&apos;s summers push indoor humidity up — June
              through August is the demand peak — and an attic with a
              slow leak from 2019 gets a fresh growth cycle every
              single summer until the leak is fixed.
            </p>
            <p>
              The metro averages about 70% relative humidity, and
              summer humidity routinely pushes indoor levels above 60%
              — past the EPA&apos;s 30–50% ideal. Every month averages
              2–4 inches of precipitation, with no true dry season.
              The attic never gets a dry month to recover in.
            </p>
            <p>
              Winter does its own damage: freeze-thaw winters drive
              ice dams and attic moisture, pushing meltwater under
              aging shingles so soaked sheathing in poorly ventilated
              attics grows mold all winter, unseen. The seasons take
              turns feeding the same attic.
            </p>
          </div>
        </div>
      </section>

      {/* The fix, in order — general guidance */}
      <section className="block" aria-labelledby="fix-order">
        <div className="wrap">
          <span className="eyebrow reveal">What to do</span>
          <h2 id="fix-order" className="reveal">
            The Fix, in Order
          </h2>
          <div className="richtext">
            <p>
              The fix follows the same logic as the cause: find the
              moisture source (the roof damage), repair it, then
              remediate the mold.
            </p>
            <p>
              The job follows the certified protocol: containment,
              removal, treatment, moisture fix, verification —
              photo-documented at every step. A certified inspection
              maps moisture, samples air and surfaces where warranted,
              and ends with a written remediation protocol and an exact
              quote. If there is no mold, we say so. See our{" "}
              <Link href="/services/attic-mold-removal/">
                attic mold removal service page
              </Link>{" "}
              for how attic jobs are scoped.
            </p>
            <p>
              And the order matters: removal without the source fixed
              comes back. A roof that still leaks will regrow
              everything that was removed, in the same attic, by the
              next humid season.
            </p>
          </div>
        </div>
      </section>

      {/* Renters and the paper trail — general guidance */}
      <section className="block alt" aria-labelledby="renter-trail">
        <div className="wrap">
          <span className="eyebrow reveal">For renters</span>
          <h2 id="renter-trail" className="reveal">
            Renters, Landlords, and the Paper Trail
          </h2>
          <div className="richtext">
            <p>
              Not every Dayton attic belongs to its owner — and after a
              storm, the discovery is often a move-in inspection, a
              maintenance request that sat too long, or a tenant who
              smells something the landlord can&apos;t see.
            </p>
            <p>
              The paper trail is what turns a discovery into a fix:
              photograph it, notify the landlord or property manager in
              writing, and get the moisture source scoped. A written
              scope, moisture readings, and before-and-after
              documentation give the landlord, the tenant, or the
              incoming family the same readable record. We give no
              legal advice; what the lease says and what the documented
              scope shows decide who pays.
            </p>
            <p>
              Scope first, documentation second, and the
              landlord&apos;s fix first — removal without the source
              fixed comes back, and a scope nobody can read helps
              nobody.
            </p>
          </div>
        </div>
      </section>

      {/* Marked clearly as Dayton-specific */}
      <section className="block alt" aria-labelledby="about-this-story">
        <div className="wrap">
          <span className="eyebrow reveal">About this story</span>
          <h2 id="about-this-story" className="reveal">
            Why We're Telling This Story
          </h2>
          <div className="richtext">
            <p className="speakable">
              This page is about Dayton, Ohio specifically — the 2019 Memorial
              Day tornadoes, Montgomery County homeowners, and the Miami Valley
              housing stock. The quotes are brief excerpts from Dayton Daily
              News reporting, attributed and linked, quoted here for research
              purposes. If you're in Dayton and your roof was touched by the
              2019 storms — or by any storm since — run the free{" "}
              <Link href="/risk-score/">mold risk check</Link> and consider an
              attic inspection before the next humid season.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Dayton Tornado Mold: Quick Answers" />

      <CtaBand
        title="Dayton attic hasn't been checked since 2019?"
        sub="Free attic inspection — we'll find the moisture source and tell you exactly what's growing up there. No obligation."
      />
    </>
  );
}
