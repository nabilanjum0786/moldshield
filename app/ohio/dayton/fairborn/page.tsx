import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import {
  JsonLd,
  serviceSchema,
  faqJsonLd,
  speakableSchema,
} from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero, QaCallout } from "@/components/hub";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { TownImageStrip } from "@/components/TownImageStrip";
import { Icon } from "@/components/icons";

/**
 * FAIRBORN TOWN PAGE, /ohio/dayton/fairborn/
 * Fifth bespoke town page of the Dayton pilot (2026-10-27). A static route
 * here takes precedence over the generic app/[state]/[city]/[page] town
 * template, because this page carries Fairborn-only research, the locked
 * title/H1 formula, and pack-built FAQs that the generic template cannot
 * express.
 *
 * Every local fact below comes from town-research/fairborn-oh-research.md
 * (researched 2026-10-26). Anything that pack flagged UNVERIFIED is
 * deliberately absent: no Fairborn tornado date or Fairborn tornado damage
 * (the May 27, 2019 EF3 ran Riverside to Xenia Township and is metro
 * context only; Fairborn that night had a radar-indicated warning, not a
 * confirmed touchdown), no city-level flood figure (none was verified),
 * no single count of moved Osborn houses (sources give nearly 200, 243,
 * and nearly 400, the page says "hundreds" and picks none of them), no
 * Wright State or base personnel counts, and no invented review, rating,
 * address, price, customer, or job story. ZIP codes are omitted: the
 * pack's ZIP line and the seed file disagree, so no ZIP claim is made.
 * Cost figures are published market ranges, labeled as such.
 */

export const revalidate = 3600;

const URL = `${siteConfig.siteUrl}/ohio/dayton/fairborn/`;

export const metadata: Metadata = {
  // `absolute` bypasses the layout's `%s | MoldShield` template so the
  // rendered title matches the locked formula exactly.
  title: {
    absolute:
      "Mold Remediation in Fairborn, OH | MoldMelt",
  },
  description:
    "MoldMelt connects Fairborn, OH homeowners with certified local specialists for attic, basement, crawl space, black mold and inspection help.",
  alternates: { canonical: URL },
};

const FAQS: { q: string; aHtml: string }[] = [
  {
    q: "I'm renting and found mold. Who pays for removal?",
    aHtml:
      "Start with documentation, not demolition. Photograph it, notify your landlord or property manager in writing, and get the moisture source scoped, removal without the source fixed comes back. This page gives no legal advice: what the lease says and what the documented scope shows decide who pays. A certified local specialist can inspect, map the moisture, and put the scope in writing so the landlord has something real to act on.",
  },
  {
    q: "We're moving in / moving out. Can you document the mold for the handover?",
    aHtml:
      "Yes, that handover moment is one of the most common reasons Fairborn homes get inspected. With Wright-Patterson Air Force Base next door and Wright State University inside the city limits, houses here change hands often, and every handover is a discovery: a move-in inspection, a maintenance request that sat too long, or a PCS move. A written scope, moisture readings, and before-and-after documentation give the landlord, the tenant, or the incoming family the same readable record.",
  },
  {
    q: "How much does mold removal cost in Fairborn?",
    aHtml:
      "The published market framing is $10–$25 per square foot for professional remediation, with metro sources also quoting $500 to $10,000+ by job type and location. Those are market ranges, not a quote for your home. Your inspection produces the exact written price for your house, once the affected area, the location, and the moisture source are known.",
  },
  {
    q: "Does Fairborn flood?",
    aHtml:
      "Not as a river town, and the honest answer starts with why Fairborn exists at all. Old Osborn was moved out of the Huffman Dam basin after the Great Dayton Flood of March 1913, and the Miami Conservancy District's dams now hold the region's rivers back. Today's risk in a Fairborn house is basement seepage, storm-water intrusion, and aging plumbing, not a river story. No city-level flood figure is claimed here; check the specific address.",
  },
  {
    q: "My house is from the 1950s. Is the basement the problem?",
    aHtml:
      "It is the first place to look. 37.0% of Fairborn was built in 1950–1969, and those basements are now 55–75 years old, with aging plumbing and later finishes that hide the first leak. An inspection finds the source before walls come down: visible growth means remediate, smell with no visible source means test first.",
  },
  {
    q: "Do I need mold testing before removal?",
    aHtml:
      "Visible growth means remediate; smell with no visible source, a real-estate deal, or a doctor's order means test first. In Fairborn that distinction matters because so much growth sits behind finished walls and under sinks in rentals, unreported for months. Testing and moisture mapping find the source, so remediation removes the mold and fixes the water that fed it, instead of just cleaning what is visible.",
  },
  {
    q: "Is there a Fairborn tornado I should worry about for mold?",
    aHtml:
      "No Fairborn tornado is claimed here, because none was confirmed. The May 27, 2019 EF3 ran from Riverside to Xenia Township (metro context, not a Fairborn event), and Fairborn that night was under a tornado warning with radar-indicated rotation, not a confirmed touchdown. Fairborn's storm story is the ordinary one: heavy-rain intrusion into aging roofs and basements, and sewer backups after heavy rainfall.",
  },
  {
    q: "I'm a landlord. What documentation do you provide?",
    aHtml:
      "A written scope, moisture readings, and before-and-after documentation, the same readable record for the landlord, the tenant, or the incoming family. In Fairborn that paper trail matters more than most towns: with nearly half the homes rented and houses changing hands around the base and the university, every handover is a discovery, and a documented scope keeps it from becoming a dispute. This page gives no legal advice; what the lease says and what the documented scope shows decide who pays.",
  },
  {
    q: "What does the inspection include in Fairborn?",
    aHtml:
      "An inspection by a certified local specialist maps moisture, samples air and surfaces where warranted, and ends with a written remediation protocol and an exact quote, no obligation. In Fairborn that usually means the 1950s–60s basement first: aging plumbing, later finishes hiding the first leak, and sump and drainage condition, then the attic, where low-slope additions, where present, can pond water and leak at seams. If there is no mold, the specialist says so.",
  },
];

export default function FairbornPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: "Mold Removal in Fairborn, OH",
            description:
              "Mold remediation in Fairborn, Ohio: attic, basement, crawl space and black mold, with inspections and transparent market pricing.",
            url: URL,
            areaServed: ["Fairborn", "Dayton", "Ohio"],
          }),
          faqJsonLd(FAQS),
          speakableSchema({ url: URL, cssSelectors: [".speakable"] }),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Ohio", href: "/ohio/" },
          { name: "Dayton", href: "/ohio/dayton/" },
          { name: "Fairborn" },
        ]}
      />

      <HubHero
        h1="Mold Remediation in Fairborn, OH"
        answer="Fairborn is the town that moved, and its houses still carry that history. After the Great Dayton Flood of 1913, old Osborn was moved out of the Huffman Dam basin, then merged with Fairfield in 1950. Today 61.4% of Fairborn homes predate 1980, nearly half are rented, and the mold is usually found at a move-in inspection or in a landlord's leak. MoldMelt connects Fairborn homeowners with certified local specialists for attic, basement, crawl space and black mold work, with inspections, transparent market pricing, and photo-documented jobs."
      />

      {/* Fairborn by the numbers */}
      <section className="trust-strip block" aria-label="Fairborn mold facts">
        <div className="wrap">
          <div className="stat-row">
            <div className="stat reveal">
              <div className="num">34,510</div>
              <div className="lbl">residents at the 2020 census</div>
              <div className="src">Source: Census QuickFacts</div>
            </div>
            <div className="stat reveal" data-delay="1">
              <div className="num">61.4%</div>
              <div className="lbl">of Fairborn homes built before 1980</div>
              <div className="src">
                Source: point2homes decade-built table
              </div>
            </div>
            <div className="stat reveal" data-delay="2">
              <div className="num">1970</div>
              <div className="lbl">
                median construction year of a Fairborn home
              </div>
              <div className="src">Source: point2homes</div>
            </div>
            <div className="stat reveal" data-delay="3">
              <div className="num">48.8%</div>
              <div className="lbl">
                of Fairborn homes renter-occupied, the most renter-heavy of the Dayton-area towns covered here
              </div>
              <div className="src">Source: Census QuickFacts</div>
            </div>
          </div>
        </div>
      </section>

      <TownImageStrip />

      {/* 1, The town that moved */}
      <section className="block" aria-labelledby="moved-h">
        <div className="wrap">
          <span className="eyebrow reveal">Fairborn, Ohio</span>
          <h2 id="moved-h" className="reveal">
            The Town That Moved: Then Merged
          </h2>
          <p className="lede reveal">
            Fairborn did not exist as one town until January 1, 1950, when
            Osborn and Fairfield merged: &ldquo;Fair&rdquo; from Fairfield,
            &ldquo;born&rdquo; from Osborn. And Osborn itself had already
            moved once: after the Great Dayton Flood of March 1913, the
            Miami Conservancy District&apos;s Huffman Dam project put old
            Osborn inside a flood-control basin, so the town moved
            itself. The move began in 1921/1922, took about two years, and
            relocated hundreds of houses. Sources differ on the exact
            count, so this page picks none of them.
          </p>
          <p className="reveal">
            Many of those original Osborn houses still stand in
            Fairborn&apos;s Osborn Historic District, moved houses on
            1920s foundations, now a century old. That history is a
            mechanism worth a closer look, not a measured claim: a house moved in
            1922 sits on a foundation poured a century ago, under a
            structure older still, re-set, re-plumbed, and re-graded by
            hand. Moved-house basements and crawl spaces deserve a
            closer look at the sill, the grade, and the old plumbing
            runs, but nobody should sell &ldquo;moved houses get more
            mold,&rdquo; because that rate was not measured.
          </p>
          <QaCallout q="Why the town that moved matters for mold">
            Because the flood story is history, not a river-flooding
            page. Fairborn exists because of flood control, and the
            dams now hold the region&apos;s rivers back. The water story
            in today&apos;s houses is the ordinary one: aging plumbing,
            basement seepage, and storm-water intrusion.{" "}
            <span className="heo">
              Mold follows water: find the water, and you&apos;ve found
              the mold&apos;s address.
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

      {/* 2, The 1950s–60s bulge */}
      <section className="block alt" aria-labelledby="bulge-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Housing Stock</span>
          <h2 id="bulge-h" className="reveal">
            1950s–60s, Not Ancient, and 55–75 Years Old Now
          </h2>
          <p className="lede reveal">
            Fairborn is an older-housing town, but its bulge is the
            1950s–60s, not the 1970s boom of Centerville or the
            brick-ranch template of Huber Heights: 18.7% of homes were
            built in 1950–1959 and 18.2% in 1960–1969, 37.0% of the city
            in two decades, with a median construction year of 1970 and
            61.4% of all homes predating 1980. Only 55.6% of homes are
            1-unit detached; the rest is heavily small-multi-unit and
            apartment stock, and that rental layer is a real part of
            this town&apos;s mold story, not a footnote.
          </p>
          <p className="reveal">
            That combination (1950s–60s stock, now 55–75 years old, with
            nearly half the homes rented) is why the discovery moment
            here is different. The youngest of the Dayton-area towns covered here (median age
            35.7, only 16.4% aged 65 and over) is also its most
            affordable owner market so far (median owner-occupied value
            $175,000, median gross rent $977), and its houses change
            hands more than most Dayton towns. Every handover is a
            mold discovery.
          </p>
        </div>
      </section>

      {/* 3, The landlord's leak */}
      <section className="block" aria-labelledby="renter-h">
        <div className="wrap">
          <span className="eyebrow reveal">When It Happens</span>
          <h2 id="renter-h" className="reveal">
            The Landlord&apos;s Leak Is the Tenant&apos;s Mold
          </h2>
          <p className="lede reveal">
            In Fairborn, the discovery is often a move-in inspection, a
            maintenance request that sat too long, or a PCS move, not
            just an owner with a wet basement. Wright-Patterson Air
            Force Base sits next door and Wright State University sits
            inside the city limits, so arrivals and departures are
            constant, and heavy student-rental turnover near Wright
            State means deferred maintenance: slow leaks behind walls,
            under sinks, and in bathrooms that go unreported for
            semesters at a time.
          </p>
          <p className="reveal">
            Tenants, landlords, and property managers all face the
            same limit: no inspection promises a tenant a remedy on
            its own. Scope first, documentation
            second, and the landlord&apos;s fix first: removal without
            the source fixed comes back. A written scope, moisture
            readings, and before-and-after documentation are what a
            landlord, a tenant, or an incoming family can all read,
            and what keeps a handover from becoming a dispute.
          </p>
        </div>
      </section>

      {/* 4, No borrowed storm story */}
      <section className="block alt" aria-labelledby="storm-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Storm Story</span>
          <h2 id="storm-h" className="reveal">
            No Fairborn Tornado, and That Honesty Is the Point
          </h2>
          <p className="lede reveal">
            No Fairborn tornado is claimed here, because none was
            confirmed. The May 27, 2019 EF3 ran from Riverside to Xenia
            Township, 10 miles at 135–140 mph, metro context, not a
            Fairborn event. Fairborn that night was under a tornado
            warning with radar-indicated rotation over the town, not a
            confirmed touchdown, and Fairborn&apos;s Cemex Reserve park
            later received Beavercreek&apos;s tornado yard debris. Both
            are honest Fairborn-adjacent facts; neither is Fairborn
            tornado damage, and neither is borrowed here as if it
            were.
          </p>
          <p className="reveal">
            Fairborn&apos;s storm story is the ordinary one: heavy-rain
            intrusion into aging roofs and basements, and sewer backups
            after heavy rainfall in older homes with aging plumbing and
            finished basements. Nearby{" "}
            <Link href="/ohio/dayton/beavercreek/">Beavercreek</Link>{" "}
            carries the 2019 EF3 story; the wider record is in{" "}
            <Link href="/stories/tornado-mold-dayton/">Dayton tornado and mold history</Link>.
          </p>
        </div>
      </section>

      {/* 5, Service sections, localized */}
      <section className="block alt" aria-labelledby="services-h">
        <div className="wrap">
          <span className="eyebrow reveal">Services in Fairborn</span>
          <h2 id="services-h" className="reveal">
            Every Mold Service, Localized to Fairborn
          </h2>
          <p className="lede reveal">
            Partner specialists follow the same sequence on every job:
            containment, removal, treatment, moisture fix, verification.
            Each service below is shaped by what Fairborn homes actually
            present. Disclosure: MoldMelt connects homeowners with certified local specialists serving the Dayton, Ohio area. The partner specialist inspects, quotes in writing, and carries out the work.
          </p>

          <h3 className="reveal" style={{ marginTop: 32 }}>
            Attic Mold in Fairborn&apos;s Mid-Century Roofs
          </h3>
          <p className="reveal">
            Fairborn attics carry the mid-century story: low-slope
            additions, where present, can pond water and leak at seams,
            and aging roofs over 1950s–60s stock can grow mold unseen in
            sheathing and insulation for months. The partner specialist
            removes the growth with HEPA-filtered equipment, treats the
            surface, and addresses the cause (roof-leak repair,
            ventilation, and air sealing), so it does not return with the
            next storm.{" "}
            <Link className="more" href="/ohio/dayton/attic-mold-removal/">
              Attic mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/attic-mold-removal/">
              Attic mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Crawl Spaces Under Moved Osborn Houses
          </h3>
          <p className="reveal">
            Where Fairborn homes have crawl spaces (including under
            moved Osborn houses re-set a century ago), summer humidity
            and damp soil keep them wet for months, and old plumbing runs
            and grade problems feed the damp. The partner specialist
            remediates the mold, then addresses the moisture with
            encapsulation, drainage
            correction, and dehumidification, because a crawl space
            that stays damp will simply regrow what was removed.{" "}
            <Link
              className="more"
              href="/ohio/dayton/crawl-space-mold-remediation/"
            >
              Crawl space mold remediation in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/crawl-space-mold-remediation/">
              Crawl space mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            1950s–60s Fairborn Basements and the Move-In Discovery
          </h3>
          <p className="reveal">
            This is Fairborn&apos;s signature job: 1950s–60s basements,
            aging plumbing, and later finishes hiding the first leak,
            often found at a move-in inspection or after a maintenance
            request sat too long. Basement work here starts with the
            water: plumbing condition, seepage entry points, and
            sump and drainage condition, then containment, removal,
            treatment, and a moisture fix that matches the source.{" "}
            <Link className="more" href="/ohio/dayton/basement-mold-removal/">
              Basement mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/basement-mold-removal/">
              Basement mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Black Growth in Finished Basements and Rental Bathrooms
          </h3>
          <p className="reveal">
            Stachybotrys chartarum (the mold behind the health scares)
            thrives on the same chronically wet drywall and cellulose
            materials that Fairborn&apos;s finished-over basements and
            rental bathrooms provide. The partner specialist works under
            containment with negative-air pressure, removes the affected
            material, and verifies clearance before the space goes back
            into use. If a Fairborn home has visible black growth, keep
            children and anyone with breathing trouble out of the room
            until it is assessed.{" "}
            <Link className="more" href="/ohio/dayton/black-mold-removal/">
              Black mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/black-mold-removal/">
              Black mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Handover Inspections for Fairborn Rentals
          </h3>
          <p className="reveal">
            Not sure it is mold? In a town where so much growth sits
            behind walls and under sinks in rentals, unreported for
            months, uncertainty is the normal starting point, and it is
            exactly what a handover inspection is for. An inspection by
            a certified local specialist maps moisture, samples air and
            surfaces where warranted, and ends with a written remediation
            protocol and an exact quote. If there is no mold, the
            specialist says so.{" "}
            <Link
              className="more"
              href="/ohio/dayton/mold-inspection-testing/"
            >
              Mold inspection &amp; testing in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/mold-inspection-testing/">
              Mold inspection guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Sewer Backup and Heavy-Rain Water in Fairborn
          </h3>
          <p className="reveal">
            A sewer backup or heavy-rain intrusion into a finished
            Fairborn basement is the urgent case: contaminated water,
            wet drywall and flooring, and, under EPA guidance, mold can
            start growing on wet materials within 24–48 hours. Stop the
            water source if it is safe to do so, keep people out of
            sewage-affected rooms, photograph the damage for the
            landlord or insurer, and call{" "}
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>{" "}
            to be connected with a certified local specialist for
            emergency assessment, containment, and removal of affected
            material.{" "}
            <Link className="more" href="/ohio/dayton/emergency-mold-removal/">
              Emergency mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/emergency-mold-removal/">
              Emergency mold removal guide <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      {/* 6, Cost, as market ranges */}
      <section className="block" aria-labelledby="cost-h">
        <div className="wrap">
          <span className="eyebrow reveal">Transparent Pricing</span>
          <h2 id="cost-h" className="reveal">
            What Mold Remediation Costs in Fairborn
          </h2>
          <p className="lede reveal">
            These are published market ranges, not MoldMelt prices. Your
            inspection produces the exact written quote for your
            home. The market consensus across national pricing sources is
            $10–$25 per square foot for professional remediation, with
            metro sources also quoting $500 to $10,000+ by job type and
            location.
          </p>
          <div className="table-scroll reveal" style={{ marginTop: 24 }}>
            <table className="cmp">
              <thead>
                <tr>
                  <th>Job type</th>
                  <th>Typical market range</th>
                  <th>What it usually covers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Per square foot (all jobs)</td>
                  <td>$10–$25 / sq ft</td>
                  <td>Market consensus range; the unit most quotes are built on</td>
                </tr>
                <tr>
                  <td>Metro range by job type</td>
                  <td>$500–$10,000+</td>
                  <td>Metro-source range by type and location; small jobs at the low end, large finished-basement jobs at the high end</td>
                </tr>
                <tr>
                  <td>Basement</td>
                  <td>$500–$3,000</td>
                  <td>National market range; finished vs unfinished, sump and drainage work</td>
                </tr>
                <tr>
                  <td>Finished basement</td>
                  <td>$3,000–$10,000+</td>
                  <td>National market range where drywall or flooring removal is needed</td>
                </tr>
                <tr>
                  <td>Black mold remediation</td>
                  <td>$1,500–$3,500 typical</td>
                  <td>National market range; small contained jobs $500–$1,500, large multi-room jobs $3,500–$8,000+</td>
                </tr>
                <tr>
                  <td>Inspection with sampling</td>
                  <td>$300–$800</td>
                  <td>National market range for inspection with air or surface sampling</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            What moves the price in a Fairborn home: the affected area
            in square feet; the location (attic, crawl space, or
            basement); whether the moisture source needs fixing: aging
            plumbing, a roof leak, or drainage correction, and not
            just the mold itself; how much finished material must come
            out; and whether verification testing is included. A small
            attic patch and a rental basement found at move-in are
            different jobs with different prices, and any quote that
            ignores the water source should be treated with suspicion.
          </p>
          <p className="disclaimer reveal">
            Ranges: published national market data plus metro-source
            ranges, labeled as market ranges, not quotes. Fairborn
            pricing is confirmed at your inspection, with a written
            quote and no obligation. A professional inspection by a
            certified local specialist is a separate, paid service;
            confirm the fee when you book.
          </p>
          <p className="reveal" style={{ marginTop: 18 }}>
            Compare the full breakdown in the 
            <Link href="/services/mold-removal-cost/">mold removal cost guide</Link> 
            and the 
            <Link href="/ohio/dayton/mold-removal-cost/">Dayton mold removal cost page</Link>,
            or run your own numbers in the 
            <Link href="/tools/mold-cost-calculator/">mold cost calculator</Link> 
            before you book a Fairborn inspection.
          </p>

        </div>
      </section>

      {/* Tools, checklist, guides */}
      <section className="block" aria-labelledby="tools-h">
        <div className="wrap">
          <span className="eyebrow reveal">Before You Book</span>
          <h2 id="tools-h" className="reveal">
            Check It Yourself First: Fairborn Tools and Guides
          </h2>
          <p className="lede reveal">
            Start with the{" "}
            <Link href="/checklist/">Mold Self-Inspection Checklist</Link>{" "}
            and walk the basement, bathrooms, and under-sink cabinets
            room by room before anyone quotes you. Renters can build a
            written record with the{" "}
            <Link href="/tools/landlord-letter/">landlord letter tool</Link>{" "}
            and read the{" "}
            <Link href="/guides/tenant-rights-mold/">tenant rights and mold guide</Link>;
            landlords and managers can use the{" "}
            <Link href="/guides/property-managers/">property managers guide</Link>{" "}
            for handover documentation. After a sewer backup or leak,
            the{" "}
            <Link href="/tools/insurance-checker/">insurance checker</Link>{" "}
            helps you sort what to document before you call.
          </p>
        </div>
      </section>

      {/* 7, Fairborn areas covered */}
      <section className="block alt" aria-labelledby="areas-h">
        <div className="wrap">
          <span className="eyebrow reveal">Fairborn Neighborhoods</span>
          <h2 id="areas-h" className="reveal">
            Fairborn Areas Covered
          </h2>
          <p className="lede reveal">
            Partner specialists serve homes across Fairborn: Downtown
            Fairborn and Main Street, the Osborn Historic District, the
            Wright State University area, and the base-adjacent
            neighborhoods near Wright-Patterson Air Force Base, along
            Colonel Glenn Highway and Hebble Avenue and the I-675
            corridor alike. Nearby pages cover{" "}
            <Link href="/ohio/dayton/beavercreek/">Beavercreek</Link>,{" "}
            <Link href="/ohio/dayton/springfield/">Springfield</Link>,
            and the wider metro from the{" "}
            <Link href="/ohio/dayton/">Dayton hub</Link>. Disclosure: MoldMelt connects homeowners with certified local specialists serving the Dayton, Ohio area. The partner specialist inspects, quotes in writing, and carries out the work.
          </p>
        </div>
      </section>

      {/* 8, Two villages, one city */}
      <section className="block" aria-labelledby="twovillages-h">
        <div className="wrap">
          <span className="eyebrow reveal">Fairborn, Ohio</span>
          <h2 id="twovillages-h" className="reveal">
            Two Villages, One City: The 28 Years Between
          </h2>
          <p className="lede reveal">
            Fairborn did not exist as one town until January 1, 1950,
            but the two halves lived side by side as separate villages
            for 28 years before that. After old Osborn moved out of
            the Huffman Dam basin, Osborn and Fairfield co-existed
            from 1924 to 1950, two villages a short walk apart, before
            merging into one city and taking &ldquo;Fair&rdquo; from
            Fairfield and &ldquo;born&rdquo; from Osborn.
          </p>
          <p className="reveal">
            The move itself began in 1921/1922 and took about two
            years, relocating hundreds of houses. Sources differ on
            the exact count, giving nearly 200 in one account, 243 in
            another, and nearly 400 in a third, so this page picks none of
            them and say hundreds. Many of those original Osborn
            houses still stand in Fairborn&apos;s Osborn Historic
            District, moved houses on 1920s foundations, now a
            century old.
          </p>
          <p className="reveal">
            Fairborn is literally two towns stitched together, and its
            housing stock carries both halves&apos; ages: the moved
            Osborn houses with their century-old bones, and the
            Fairfield side that grew up alongside them. A house moved
            in 1922 sits on a foundation poured a century ago, under
            a structure older still, re-set, re-plumbed, and re-graded
            by hand, which is why moved-house basements and crawl
            spaces deserve a closer look at the sill, the grade, and
            the old plumbing runs.
          </p>
        </div>
      </section>

      {/* 9, Fairborn by the numbers */}
      <section className="block alt" aria-labelledby="numbers-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Full Housing Picture</span>
          <h2 id="numbers-h" className="reveal">
            Fairborn by the Numbers
          </h2>
          <p className="lede reveal">
            The 1950s–60s bulge is the headline, but the rest of the
            decade table fills out the town: 6.1% of homes predate
            1940, 6.4% were built in the 1940s, 11.9% in the 1970s,
            10.6% in the 1980s, 11.0% in the 1990s, 10.3% in the
            2000s, 5.0% in the 2010s, and 1.6% in 2020 or later.
            Fairborn is an older-housing town all the way through,
            not just in one decade.
          </p>
          <p className="reveal">
            The people: the Census July 1, 2024 estimate puts
            Fairborn at 35,105 residents, up from 34,510 at the 2020
            census, across 15,911 households at 2.14 persons per
            household. Median household income is $61,751 (DataUSA,
            2024), among the most affordable owner markets covered here, at a $175,000 median owner-occupied value and $977
            median gross rent.
          </p>
          <p className="reveal">
            The housing mix is the rental layer in numbers: only
            55.6% of homes are 1-unit detached, and the rest is
            heavily small-multi-unit and apartment stock: 6.4%
            2-unit, 6.5% 3–4 unit, 10.4% 5–9 unit, and 9.2% 10–19
            unit. That is not a footnote to Fairborn&apos;s mold
            story; with 48.8% of homes renter-occupied, it is the
            story.
          </p>
        </div>
      </section>

      {/* 10, The paper trail */}
      <section className="block" aria-labelledby="papertrail-h">
        <div className="wrap">
          <span className="eyebrow reveal">For Tenants, Landlords, and Managers</span>
          <h2 id="papertrail-h" className="reveal">
            The Move-In / Move-Out Paper Trail
          </h2>
          <p className="lede reveal">
            In Fairborn, the discovery is often a move-in inspection,
            a maintenance request that sat too long, or a PCS move,
            not just an owner with a wet basement. Wright-Patterson
            Air Force Base sits next door and Wright State University
            sits inside the city limits, so arrivals and departures
            are constant, and heavy student-rental turnover near
            Wright State means deferred maintenance: slow leaks
            behind walls, under sinks, and in bathrooms that go
            unreported for semesters at a time.
          </p>
          <p className="reveal">
            The paper trail is what turns a discovery into a fix. A
            written scope, moisture readings, and before-and-after
            documentation give the landlord, the tenant, or the
            incoming family the same readable record, and what keeps
            a handover from becoming a dispute. Photograph it, notify
            the landlord or property manager in writing, and get the
            moisture source scoped before anyone talks about who
            pays: removal without the source fixed comes back, and a
            scope nobody can read helps nobody.
          </p>
          <p className="reveal">
            No inspection on its own promises a tenant a remedy.
            Scope first, documentation second, and the
            landlord&apos;s fix first. What the lease says and what
            the documented scope shows decide who pays; what the
            partner specialist delivers is the scope, the readings,
            and the record.
          </p>
        </div>
      </section>

      {/* 11, Downtown and the historic district */}
      <section className="block alt" aria-labelledby="downtown-h">
        <div className="wrap">
          <span className="eyebrow reveal">Fairborn Places</span>
          <h2 id="downtown-h" className="reveal">
            Downtown Fairborn and the Osborn Historic District
          </h2>
          <p className="lede reveal">
            Downtown Fairborn and Main Street are the town&apos;s
            center (the city&apos;s Hometown Heroes banner program
            runs along Main Street), and the Osborn Historic District
            is where the moved town still stands: original Osborn
            houses, relocated in 1921/1922, on foundations poured a
            century ago. The Wright State University area, at 3640
            Colonel Glenn Highway inside the city limits, and the
            base-adjacent neighborhoods near Wright-Patterson Air
            Force Base complete the map, along Colonel Glenn Highway
            and Hebble Avenue and the I-675 corridor.
          </p>
          <p className="reveal">
            One Fairborn place belongs in the storm story and nowhere
            else: Cemex Reserve park, a wetlands and prairies park in
            Fairborn, received Beavercreek&apos;s tornado yard debris
            after the May 27, 2019 storms. That is an honest
            Fairborn-adjacent fact (the debris came here, the tornado
            did not), and it is the only place this page names the
            park. Fairborn&apos;s own storm story stays the ordinary
            one: heavy-rain intrusion into aging roofs and basements,
            and sewer backups after heavy rainfall.
          </p>
        </div>
      </section>

      {/* 12, What the inspection covers */}
      <section className="block" aria-labelledby="inspection-cover-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Visit</span>
          <h2 id="inspection-cover-h" className="reveal">
            What an Inspection Covers in Fairborn
          </h2>
          <p className="lede reveal">
            An inspection by a certified local specialist maps
            moisture, samples air and surfaces where warranted, and
            ends with a written remediation protocol and an exact
            quote, no obligation. If there is no mold, the specialist
            says so.
          </p>
          <p className="reveal">
            In Fairborn the inspection usually starts in the
            1950s–60s basement: aging plumbing, later finishes hiding
            the first leak, and sump and drainage condition, then
            the attic, where low-slope additions, where present, can pond water and leak
            at seams and aging roofs over mid-century stock grow
            unseen in sheathing and insulation, and the crawl space
            where one exists, including under moved Osborn houses
            re-set a century ago.
          </p>
          <p className="reveal">
            After the inspection, the partner specialist follows the
            same sequence on every house: containment, removal, treatment,
            moisture fix, verification, photo-documented at every
            step, so you see exactly what was found and what was
            fixed, even if you never enter the work zone yourself.
          </p>
        </div>
      </section>

      {/* Nearby communities */}
      <section className="block alt" aria-labelledby="nearby-h">
        <div className="wrap">
          <span className="eyebrow reveal">Nearby Communities</span>
          <h2 id="nearby-h" className="reveal">
            Northridge, Park Layne, Enon and Crystal Lakes
          </h2>
          <p className="lede reveal">
            Smaller Clark County communities east and north of Fairborn
            are covered here rather than on pages of their own. Housing
            figures below are ACS 2020–2024 estimates; small-place
            margins of error are wide, so treat them as directional.
          </p>

          <h3 className="reveal" style={{ marginTop: 32 }}>Mold Help in Northridge</h3>
          <p className="reveal">
            Northridge is an unincorporated community of about 7,518
            people (2020 census) on the north side of Springfield, with
            no municipal identity of its own. About 63.2% of its homes
            were built before 1980, so aging plumbing, basement seepage,
            and roof leaks are the usual water sources to check first.
            For the city next door, see the{" "}
            <Link href="/ohio/dayton/springfield/">Springfield page</Link>;
            for a Northridge home, start with a{" "}
            <Link href="/ohio/dayton/mold-inspection-testing/">Dayton-area mold inspection</Link>{" "}
            or call <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>{" "}
            to be connected with a certified local specialist.
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>Mold Help in Park Layne</h3>
          <p className="reveal">
            Park Layne is a post-war subdivision community of about
            4,248 people (2020 census) near Enon and Medway. About 91.6%
            of its homes were built before 1980, one of the oldest
            housing mixes around Fairborn, which puts basement walls,
            original plumbing, and aging roofs at the top of the check
            list. Its exact creek and floodplain edges are not confirmed
            here, so no flood claim is made for Park Layne; check the
            specific address. See{" "}
            <Link href="/ohio/dayton/basement-mold-removal/">basement mold removal in Dayton</Link>{" "}
            or call <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>.
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>Mold Help in Enon</h3>
          <p className="reveal">
            Enon is a village of about 2,448 people between Fairborn and
            Springfield, with about 80.1% of homes built before 1980.
            Older village stock means the same first checks as Fairborn:
            basement seepage, aging plumbing, and storm-water intrusion
            after heavy rain. Start with the{" "}
            <Link href="/checklist/">Mold Self-Inspection Checklist</Link>,
            then call <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>{" "}
            to be connected with a certified local specialist if growth
            or a musty smell shows up.
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>Mold Help in Crystal Lakes</h3>
          <p className="reveal">
            Crystal Lakes is a small lake community of about 1,394
            people (2020 census) near Enon. The ACS estimate puts about
            93.4% of its homes before 1980, but for a place this small
            the margin of error is wide, so read that figure as
            &ldquo;mostly older homes,&rdquo; not an exact count. Lake
            community homes still get the standard checks: roof leaks,
            basement or crawl-space damp, and plumbing age. See{" "}
            <Link href="/ohio/dayton/crawl-space-mold-remediation/">crawl space mold remediation in Dayton</Link>{" "}
            or call <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>.
          </p>
        </div>
      </section>

      {/* 13, FAQ */}
      <section className="block" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">Fairborn Questions</span>
          <h2 id="faq-h" className="reveal">
            Fairborn Mold Questions, Answered
          </h2>
          <div className="reveal" style={{ marginTop: 24, maxWidth: 860 }}>
            <FaqAccordion items={FAQS} />
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            <Link className="more" href="/ohio/dayton/">
              See all of Dayton <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="Mold Inspection in Fairborn"
        sub="MoldMelt connects you with a certified local specialist who scopes the job and gives you a written quote."
      />
    </>
  );
}
