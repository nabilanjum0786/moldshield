import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Why Dayton Basements Flood: From the 1913 Flood to Today | ${siteConfig.brandName}`,
  description:
    "The 1913 Great Dayton Flood, the Miami Conservancy District it created, and why Dayton basements still flood — and grow mold — despite the best flood-control system in the country.",
  alternates: { canonical: `${siteConfig.siteUrl}/stories/dayton-flood-history/` },
};

const FAQS = [
  {
    question: "What was the 1913 Dayton flood?",
    answer:
      "The Great Dayton Flood of March 21–26, 1913 was Ohio's greatest natural disaster: the Great Miami River flooded after 8–11 inches of rain fell in three days on saturated soil, downtown Dayton sat under up to 20 feet of water, an estimated 360 people died, and damage exceeded $100 million in 1913 dollars. Sources: Wikipedia's Great Dayton Flood article and the Miami Conservancy District's own history.",
  },
  {
    question: "What is the Miami Conservancy District?",
    answer:
      "Created by Ohio's Conservancy Act (signed March 17, 1914; the District itself was officially formed in June 1915), the MCD built a flood-protection system of five dry dams, 43 miles of levees, and channel improvements between 1918 and 1922 for over $32 million. It has protected Dayton from a repeat of 1913 more than 1,500 times. It handles river flooding — not the localized flash floods and stormwater failures that still fill Dayton basements.",
  },
  {
    question: "Why do Dayton basements still flood if the flood-control system works?",
    answer:
      "The MCD's dams and levees protect against Great Miami River flooding. Modern basement flooding comes from elsewhere: intense cloudburst rain that overwhelms storm drains, sewer backups, sump pump failures during power outages, and groundwater pressure on foundations. The September 2026 Dayton flash flood — up to 6 inches of rain in hours, per weather.com — flooded basements the river system was never designed to prevent. Sources: weather.com, Sept 2026.",
  },
  {
    question: "My basement flooded. How fast does mold become a risk?",
    answer:
      "EPA guidance says mold can germinate within 24–48 hours on wet materials. For a flooded basement: remove standing water, run dehumidifiers and fans, and get porous materials that stayed wet drying or removed within that window. Our free flood planner tool walks through the first 48 hours, and our basement mold removal page covers the remediation side.",
  },
  {
    question: "How many times has the Miami Conservancy District system been tested?",
    answer:
      "More than 1,500 times since completion — that is the District's own count of flood events the system has held back, and no flood as severe as 1913 has ever recurred. The system handles river flooding; the flash floods and stormwater failures that still fill Dayton basements are a different problem, and they are the ones the 48-hour rule is for.",
  },
  {
    question: "Did the 1913 flood hit towns outside Dayton?",
    answer:
      "Yes — the whole Miami Valley. Troy was drowned in the Great Flood of 1913 and rebuilt behind 3.5 miles of levee. In Piqua, the flood's deadliest day killed 44 people in Shawnee. And Fairborn exists because of the flood: old Osborn was moved out of the Huffman Dam basin after 1913, then merged with Fairfield in 1950.",
  },
  {
    question: "How do I check my own address's flood risk?",
    answer:
      "Check the specific address, not the town. FEMA flood-map zones are address-level, not town-level — look up your address through the FEMA Map Service Center. First Street rates Centerville's flood risk minor (only 182 properties, 1.7%, at risk over 30 years), but that is a Centerville figure, not a Dayton one — and the dams hold back the river, not the groundwater under your foundation.",
  },
];

export default function DaytonFloodHistoryPage() {
  const url = `${siteConfig.siteUrl}/stories/dayton-flood-history/`;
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
          { name: "Why Dayton Basements Flood" },
        ]}
      />
      <HubHero
        h1="Why Dayton Basements Flood: From the 1913 Flood to Today"
        answer="Dayton built the finest flood-control system in America after 1913 — and its basements still flood. The history explains the paradox: the system tamed the river, but modern flooding comes from the sky, the sewers, and the soil around your foundation. Sources verified below."
      />

      {/* 1913 — VERIFIED */}
      <section className="block" aria-labelledby="flood-1913">
        <div className="wrap">
          <span className="eyebrow reveal">Verified · March 1913</span>
          <h2 id="flood-1913" className="reveal">
            The Great Dayton Flood: March 21–26, 1913
          </h2>
          <div className="richtext">
            <p>
              In late March 1913, a series of severe winter rainstorms stalled
              over the Midwest. Within three days, 8–11 inches of rain fell
              across the Great Miami River watershed on already saturated
              soil — more than 90% ran off. The existing levees failed, and
              downtown Dayton flooded up to 20 feet deep. An estimated 360
              people died, and damage topped $100 million in 1913 dollars.
            </p>
            <p>
              It remains the greatest natural disaster in Ohio history, and the
              volume of water that passed through the river channel during the
              storm equaled the monthly flow over Niagara Falls. (
              <a
                href="https://en.wikipedia.org/wiki/Great_Dayton_Flood"
                rel="noopener noreferrer"
              >
                Wikipedia: Great Dayton Flood
              </a>
              )
            </p>
          </div>
        </div>
      </section>

      {/* MCD — VERIFIED */}
      <section className="block alt" aria-labelledby="mcd">
        <div className="wrap">
          <span className="eyebrow reveal">Verified · 1914–1922</span>
          <h2 id="mcd" className="reveal">
            The Answer: The Miami Conservancy District
          </h2>
          <div className="richtext">
            <p>
              Dayton's response to the flood was one of the great engineering
              stories in American history. The Ohio General Assembly passed the
              Conservancy Act — signed March 17, 1914 — enabling conservancy
              districts with taxing power. The Miami Conservancy District was
              officially created in June 1915, and under chief engineer Arthur
              Ernest Morgan it built a flood-protection system of five dry
              dams, 43 miles of levees, and river-channel improvements between
              1918 and 1922, at a cost exceeding $32 million.
            </p>
            <p>
              The system worked — spectacularly. Since completion, it has
              protected the Dayton area from flooding more than 1,500 times,
              and no flood as severe as 1913 has ever recurred. The Ohio model
              was later copied by Indiana, New Mexico, Colorado, and others. (
              <a
                href="https://www.mcdwater.org/about-mcd/the-history-of-mcd"
                rel="noopener noreferrer"
              >
                Miami Conservancy District: official history
              </a>
              ;{" "}
              <a
                href="https://en.wikipedia.org/wiki/Great_Flood_of_1913"
                rel="noopener noreferrer"
              >
                Wikipedia: Great Flood of 1913
              </a>
              )
            </p>
          </div>
        </div>
      </section>

      {/* Why it still floods — sourced + general building science */}
      <section className="block" aria-labelledby="still-floods">
        <div className="wrap">
          <span className="eyebrow reveal">
            The paradox · sourced + building science
          </span>
          <h2 id="still-floods" className="reveal">
            So Why Do Dayton Basements Still Flood?
          </h2>
          <div className="richtext">
            <p>
              Here's the honest answer: <strong>the MCD protects against river
              flooding, and modern basement flooding isn't river
              flooding.</strong> The five dry dams control the Great Miami
              River and its tributaries. They do nothing about:
            </p>
            <ul>
              <li>
                <strong>Cloudburst flash flooding.</strong> In September 2026,
                parts of Dayton saw up to 6 inches of rain in hours — flash
                flooding shattered a basement window and sent water rushing in.
                (
                <a
                  href="https://weather.com/2026/09/23/news/weather/video/dayton-ohio-basement-flood-window-breaks"
                  rel="noopener noreferrer"
                >
                  weather.com, Sept 24, 2026
                </a>
                ) In May 2026, Dayton recorded 6.73 inches of rain in days
                against a typical May total of about 4 inches.
              </li>
              <li>
                <strong>Sewer backups.</strong> When storm sewers fill faster
                than they drain, water comes up through floor drains — the
                river system can't help.
              </li>
              <li>
                <strong>Sump pump failures.</strong> Power goes out in the
                storm that causes the flooding; the pump that needed power most
                sits dead. General building science, not a Dayton quirk.
              </li>
              <li>
                <strong>Groundwater pressure.</strong> Saturated soil presses
                water through foundation cracks, cove joints, and porous
                concrete — the most common basement mold engine there is.
              </li>
            </ul>
            <p>
              The result: Dayton's river can't flood your basement anymore, but
              Dayton's weather still can. And every one of these events feeds
              mold — the EPA's 24–48 hour rule starts ticking the moment water
              touches drywall, carpet, or insulation.
            </p>
          </div>
        </div>
      </section>

      {/* Mold tie-in + CTAs */}
      <section className="block alt" aria-labelledby="basement-mold">
        <div className="wrap">
          <span className="eyebrow reveal">What this means for your home</span>
          <h2 id="basement-mold" className="reveal">
            What a Flooded Basement Means for Mold
          </h2>
          <div className="richtext">
            <p className="speakable">
              A basement flood is a mold project with a 48-hour deadline. The
              MCD's dams hold back the river; nothing holds back groundwater
              pressure or a backed-up floor drain except preparation — sump
              pumps with battery backup, sealed foundation cracks, and
              humidity control. If your basement has flooded, run the free{" "}
              <Link href="/tools/flood-planner/">
                14-day flood action planner
              </Link>{" "}
              to work the critical first 48 hours, then see our{" "}
              <Link href="/services/basement-mold-removal/">
                basement mold removal page
              </Link>{" "}
              for how remediation is scoped when water came from below instead
              of above.
            </p>
            <p>
              This story is Dayton-specific — the flood history, the
              Conservancy District, and the Miami Valley weather patterns that
              still fill basements today. The engineering triumph of 1922
              bought Dayton a century of river safety. It can't buy the 48
              hours after a flash flood. That's on the homeowner — and the
              planner link above is where to start.
            </p>
          </div>
        </div>
      </section>

      {/* A city built where four rivers meet — sourced */}
      <section className="block" aria-labelledby="four-rivers">
        <div className="wrap">
          <span className="eyebrow reveal">The geography · sourced</span>
          <h2 id="four-rivers" className="reveal">
            A City Built Where Four Rivers Meet
          </h2>
          <div className="richtext">
            <p>
              Dayton sits at the convergence of the Great Miami River,
              the Stillwater River, the Mad River, and Wolf Creek
              within about a mile of downtown, and most of downtown
              lies in the river&apos;s natural flood plain. That is not
              a metaphor — it is the reason the city floods, and the
              reason the city had to invent modern flood control.
            </p>
            <p>
              Earlier major floods — 1805, 1828, 1847, 1866, 1898 —
              warned the city for a century before 1913. The geography
              never changed; only the engineering did. The 1913 flood
              directly caused the creation of the Miami Conservancy
              District — a pioneering watershed-wide flood-control
              system protecting the Dayton metro to this day.
            </p>
          </div>
        </div>
      </section>

      {/* The three days — VERIFIED */}
      <section className="block alt" aria-labelledby="three-days">
        <div className="wrap">
          <span className="eyebrow reveal">Verified · March 1913</span>
          <h2 id="three-days" className="reveal">
            The Three Days in March 1913
          </h2>
          <div className="richtext">
            <p>
              In late March 1913, a series of severe winter rainstorms
              stalled over the Midwest. Within three days, 8–11 inches
              of rain fell across the Great Miami River watershed on
              already saturated soil — more than 90% of it ran off.
            </p>
            <p>
              The existing levees failed, and downtown Dayton flooded
              up to 20 feet deep. Fourteen square miles of the city
              were inundated, and about 20,000 homes were destroyed. An
              estimated 360 people died across the flood zone — about
              123 of them in Dayton itself — and damage topped $100
              million in 1913 dollars.
            </p>
            <p>
              It remains the greatest natural disaster in Ohio history,
              and the volume of water that passed through the river
              channel during the storm equaled the monthly flow over
              Niagara Falls. (
              <a
                href="https://en.wikipedia.org/wiki/Great_Dayton_Flood"
                rel="noopener noreferrer"
              >
                Wikipedia: Great Dayton Flood
              </a>
              )
            </p>
          </div>
        </div>
      </section>

      {/* Morgan and the five dry dams — VERIFIED */}
      <section className="block" aria-labelledby="morgan">
        <div className="wrap">
          <span className="eyebrow reveal">Verified · 1914–1922</span>
          <h2 id="morgan" className="reveal">
            Arthur Ernest Morgan and the Five Dry Dams
          </h2>
          <div className="richtext">
            <p>
              The Ohio General Assembly passed the Conservancy Act —
              signed March 17, 1914 — enabling conservancy districts
              with taxing power. The Miami Conservancy District was
              officially created in June 1915, and under chief engineer
              Arthur Ernest Morgan it built a flood-protection system
              of five dry dams, 43 miles of levees, and river-channel
              improvements between 1918 and 1922, at a cost exceeding
              $32 million.
            </p>
            <p>
              The system worked — spectacularly. Since completion, it
              has protected the Dayton area from flooding more than
              1,500 times, and no flood as severe as 1913 has ever
              recurred. The Ohio model was later copied by Indiana, New
              Mexico, Colorado, and others. (
              <a
                href="https://www.mcdwater.org/about-mcd/the-history-of-mcd"
                rel="noopener noreferrer"
              >
                Miami Conservancy District: official history
              </a>
              )
            </p>
            <p>
              The arithmetic of it: a disaster that cost over $100
              million in 1913 dollars, answered by a system that cost
              roughly a third of that to build — and that has now held
              the line more than 1,500 times. The 1913 flood was the
              most expensive lesson Ohio ever bought; the District was
              the answer it built once and has relied on ever since.
            </p>
          </div>
        </div>
      </section>

      {/* The flood hit the whole valley — sourced */}
      <section className="block alt" aria-labelledby="whole-valley">
        <div className="wrap">
          <span className="eyebrow reveal">The valley · sourced</span>
          <h2 id="whole-valley" className="reveal">
            The Flood Hit the Whole Valley
          </h2>
          <div className="richtext">
            <p>
              Troy, the Miami County seat, was drowned in the Great
              Flood of 1913 and rebuilt behind 3.5 miles of levee —
              the only town in our service area with a river-and-levee
              story.
            </p>
            <p>
              In Piqua, the flood&apos;s deadliest day killed 44 people
              in Shawnee. Piqua is the oldest town in our service area
              — median build 1953 — and its houses are old enough to
              remember all three: built on the river, drowned by the
              river, rebuilt against it.
            </p>
            <p>
              And Fairborn exists because of the flood: after 1913,
              the Miami Conservancy District&apos;s Huffman Dam project
              put old Osborn inside a flood-control basin, so the town
              moved itself — the move began in 1921/1922, took about
              two years, and relocated hundreds of houses — then merged
              with Fairfield in 1950. Fairborn is a town the flood
              made twice over: once by moving it, once by naming it.
            </p>
          </div>
        </div>
      </section>

      {/* The two floods of 2026 — sourced */}
      <section className="block" aria-labelledby="floods-2026">
        <div className="wrap">
          <span className="eyebrow reveal">Recent · 2026 · sourced</span>
          <h2 id="floods-2026" className="reveal">
            The Two Floods of 2026
          </h2>
          <div className="richtext">
            <p>
              The river system held. The sky didn&apos;t. In May 2026,
              Dayton recorded 6.73 inches of rain in days against a
              typical May total of about 4 inches, and the Great Miami
              River hit about 30 feet, closing Miami Valley walking
              paths and canoe rentals.
            </p>
            <p>
              In September 2026, parts of Dayton saw up to 6 inches of
              rain in hours — flash flooding shattered a basement
              window and sent water rushing in, and the homeowner
              feared for her safety as water kept rising. (
              <a
                href="https://weather.com/2026/09/23/news/weather/video/dayton-ohio-basement-flood-window-breaks"
                rel="noopener noreferrer"
              >
                weather.com, Sept 24, 2026
              </a>
              )
            </p>
            <p>
              Neither flood was a river flood. Both were cloudbursts —
              intense rain falling faster than storm drains could carry
              it — and both filled basements the river system was never
              designed to prevent.
            </p>
          </div>
        </div>
      </section>

      {/* What the dams don't do — and what does it instead */}
      <section className="block alt" aria-labelledby="what-does">
        <div className="wrap">
          <span className="eyebrow reveal">
            The paradox, continued · building science
          </span>
          <h2 id="what-does" className="reveal">
            What the Dams Don&apos;t Do — and What Does It Instead
          </h2>
          <div className="richtext">
            <p>
              The five dry dams control the Great Miami River and its
              tributaries. They do nothing about cloudburst flash
              flooding, sewer backups, sump pump failures during power
              outages, or groundwater pressure on foundations. Those
              four are the modern basement-flooding list, and none of
              them is a river problem.
            </p>
            <p>
              So what does the work instead? Preparation, and only
              preparation: sump pumps with battery backup, sealed
              foundation cracks, humidity control — and the 48-hour
              clock. The MCD&apos;s dams hold back the river; nothing
              holds back groundwater pressure or a backed-up floor
              drain except preparation, and preparation is the
              homeowner&apos;s job, not the District&apos;s.
            </p>
            <p>
              That is the honest version of the story: the engineering
              triumph of 1922 bought Dayton a century of river safety.
              It can&apos;t buy the 48 hours after a flash flood.
              That&apos;s on the homeowner — and the planner link below
              is where to start.
            </p>
          </div>
        </div>
      </section>

      {/* Reading your flood risk — sourced */}
      <section className="block" aria-labelledby="read-risk">
        <div className="wrap">
          <span className="eyebrow reveal">Check your address · sourced</span>
          <h2 id="read-risk" className="reveal">
            Reading Your Flood Risk
          </h2>
          <div className="richtext">
            <p>
              Flood-map zones are address-level, not town-level. FEMA
              flood-map zone letters are mapped per address on FEMA&apos;s
              Flood Insurance Rate Maps, and a town page cannot give
              you a zone letter — any page that invents one is
              guessing. Look up the specific address through the FEMA
              Map Service Center.
            </p>
            <p>
              The statewide picture is worth one honest paragraph. Ohio
              counts 1,160 repetitive-loss structures plus 42
              severe-repetitive-loss structures (Ohio EMA State Hazard
              Mitigation Plan, May 2014 revision — the latest public
              statewide count found). A repetitive-loss structure is
              one with flood damage on two occasions in a 10-year
              period; severe repetitive loss means four or more
              separate claims payments each over $5,000 (cumulative
              over $20,000), or two or more claims whose cumulative
              building payments exceed the building&apos;s market value.
            </p>
            <p>
              The top repetitive-loss counties are Washington, Hancock,
              Ottawa, Hamilton, Erie, and Cuyahoga — no Dayton-metro
              county in the top 12. The river risk is controlled here,
              which is why the metro does not appear in the
              state&apos;s worst list — and why the floods that fill
              Dayton basements now come from the sky, the sewers, and
              the soil, not the river.
            </p>
          </div>
        </div>
      </section>

      {/* The 48-hour clock — EPA guidance */}
      <section className="block alt" aria-labelledby="clock-48">
        <div className="wrap">
          <span className="eyebrow reveal">The deadline · EPA guidance</span>
          <h2 id="clock-48" className="reveal">
            The 48-Hour Clock After a Basement Flood
          </h2>
          <div className="richtext">
            <p className="speakable">
              A basement flood is a mold project with a 48-hour
              deadline. EPA guidance says mold can germinate within
              24–48 hours on wet materials — and the clock starts when
              the water stops, not when you notice the damage.
            </p>
            <p>
              For a flooded basement: remove standing water, run
              dehumidifiers and fans, and get porous materials that
              stayed wet drying or removed within that window. Carpet,
              drywall, and insulation that can&apos;t dry in that
              window must be cut out and discarded.
            </p>
            <p>
              Run the free{" "}
              <Link href="/tools/flood-planner/">
                14-day flood action planner
              </Link>{" "}
              to work the critical first 48 hours, then see our{" "}
              <Link href="/services/basement-mold-removal/">
                basement mold removal page
              </Link>{" "}
              for how remediation is scoped when water came from below
              instead of above: containment, removal, treatment,
              moisture fix, verification — photo-documented at every
              step.
            </p>
          </div>
        </div>
      </section>

      {/* The disclosure form — sourced */}
      <section className="block" aria-labelledby="disclosure">
        <div className="wrap">
          <span className="eyebrow reveal">Selling a Dayton home · sourced</span>
          <h2 id="disclosure" className="reveal">
            The Disclosure Form: What Sellers Must Say
          </h2>
          <div className="richtext">
            <p>
              There is no mold-specific statute in Ohio, but the
              Residential Property Disclosure Form — required for
              one-to-four-unit sales under Ohio Revised Code 5302.30 —
              specifically asks whether the property has been inspected
              for mold, and its water-intrusion section covers mold
              inspections or remediation performed, plus past and
              present water intrusion and moisture damage.
            </p>
            <p>
              That is why the inspection trigger matters so much in a
              flood town: a basement that flooded in September and was
              never documented becomes a disclosure problem in March.
              Visible mold or a failed inspection can stall or kill a
              sale — buyers walk from mold they find, not mold you
              disclose.
            </p>
            <p>
              Professional remediation with moisture-fix documentation
              protects your price — and the clearance letter does the
              talking. See our{" "}
              <Link href="/guides/selling-home/">
                selling-a-home mold guide
              </Link>{" "}
              for how to document a remediation for a buyer&apos;s
              lender and inspector.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Dayton Flood History: Quick Answers" />

      <CtaBand
        title="Dayton basement flooded recently?"
        sub="Free inspection with documented findings — we'll check where the water came in and what's growing because of it."
      />
    </>
  );
}
