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
import { HubHero } from "@/components/hub";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { TownImageStrip } from "@/components/TownImageStrip";
import { Icon } from "@/components/icons";

/**
 * FRANKLIN TOWN PAGE, /ohio/dayton/franklin/
 * Facts from dayton-hyperlocal-2026-12-25/packs/franklin-pack.md and the
 * missing-towns map only. TO CONFIRM items are absent as fact: no
 * foundation-type statistic, no crawl prevalence figure, no subdivision
 * era or size claim, no employer headcounts, no tornado history, and no
 * street-level floodplain list. Cost figures are published market
 * ranges, labeled as such. Partner language only throughout.
 */

export const revalidate = 3600;

const URL = `${siteConfig.siteUrl}/ohio/dayton/franklin/`;

export const metadata: Metadata = {
  title: {
    absolute: "Mold Remediation in Franklin, OH | MoldMelt",
  },
  description:
    "Franklin, OH mold guidance for river-town homes: 68.8% built before 1980. Attic, basement, black mold, inspection and cost help near the Great Miami.",
  alternates: { canonical: URL },
};

const FAQS: { q: string; aHtml: string }[] = [
  {
    q: "How can a Mackinaw home buyer check the 1913 flood footprint?",
    aHtml:
      "Start with the Miami Conservancy District. MCD publishes 1913 flood-area and flood-depth maps for Franklin, along with levee information for the city, so a specific street can be checked against the documented 1913 footprint before purchase. Pair that map check with a basement inspection for old water lines, patched foundation cracks, and musty plaster, because a house in the Mackinaw Historic District may have taken water in 1913 and then been repaired many times since. Map first, moisture readings second, offer third.",
  },
  {
    q: "What exactly is the Franklin-Carlisle Overflow?",
    aHtml:
      "It is a designed flood path, not an accident of geography. The Great Miami River channel through Franklin is very narrow, so in the design flood the channel carries about 80 percent of the discharge and the rest passes around the western edge of the city across low-lying land. That bypass route is the Franklin Overflow, also called the Franklin-Carlisle Overflow. In January 2005 the river overflowed its banks and flooded properties at the mouth of the Overflow, with a stage of 16.5 feet at the Second Street Bridge on January 7, 2005. A small further rise would have sent flow through the Overflow itself.",
  },
  {
    q: "Does the east bank or the west bank matter for basement water in Franklin?",
    aHtml:
      "Yes, because the two banks hold different housing and different flood history. Most of Franklin, including downtown, lies east of the Great Miami, and the east side holds most of the older homes near Main Street. Across the Lion Bridge, the Mackinaw district on the west bank holds turn-of-the-century Victorians and suffered most in March 1913, when practically all houses there were under water and eleven houses were swept away. Clear Creek also enters from the east near the south edge of the city, so south-end homes have a creek question on top of the river question. Bank, era, and distance from the Overflow path all belong in a basement assessment.",
  },
  {
    q: "Dark spots are showing on attic roof boards near a turret. What causes that in a Franklin Victorian?",
    aHtml:
      "Three usual suspects, and a steep Queen Anne or Second Empire roof can hide all three: a roof leak at turret or dormer flashing, ice-dam leakage during cold snaps and thaws, and attic moisture from warm indoor air reaching cold roof boards in a home built before modern insulation standards. The pattern of the staining helps separate them. Streaks below a valley or flashing point to liquid water from above, while broad darkening across north-facing boards points more toward condensation and ventilation. An attic inspection checks the roof deck, insulation, vent paths, and bathroom exhaust routing before anyone prices removal.",
  },
  {
    q: "Can Clear Creek back up toward a south-end Franklin basement when the river runs high?",
    aHtml:
      "Clear Creek enters the Great Miami from the east near the south, downstream edge of Franklin, so south-end properties sit near a creek mouth as well as a river. When a large river runs high, a smaller creek entering it can drain slowly, and low ground near the mouth can stay wet longer than a normal rain event would explain. That is a reason to check grading, sump discharge, and foundation entry points at a south-end home after big river events, and to check the specific address on current flood maps rather than relying on a general statement about the neighborhood.",
  },
  {
    q: "Plaster walls in a 1900s Franklin home smell musty after rain. Is testing needed before renovating?",
    aHtml:
      "Testing and moisture mapping before opening plaster-era walls is a sensible sequence. Musty odor after rain points to a water path, and in a home from the paper-mill era that path may run through old flashing, a chimney, a foundation joint, or plumbing hidden behind lath and plaster. Inspection locates the moisture first, sampling can confirm what is growing where growth is not visible, and the written scope then protects original woodwork and plaster that a renovation would otherwise disturb blindly. Visible growth, by contrast, usually moves straight to containment and removal planning.",
  },
  {
    q: "Black growth appeared behind drywall in a newer Franklin subdivision basement. What should happen next?",
    aHtml:
      "Treat the finished wall as a moisture puzzle before treating it as a cleaning job. In newer subdivisions such as Franklin Landing or Sycamore Glen, a finished basement can hide a sump problem, a foundation seep, a plumbing leak, or condensation behind builder-grade drywall for months. Color alone does not identify a mold species, so testing is the route to a species answer, while moisture readings show how far the wet area extends. Containment, removal of affected material, treatment, and correction of the water source belong in one written scope, in that order.",
  },
  {
    q: "How fast can mold start after river water or a burst pipe wets a Franklin basement?",
    aHtml:
      "Mold can begin growing within 24 to 48 hours of water exposure, per EPA guidance, which is why drying and inspection on the first day matter more than cosmetic cleanup in the first week. Franklin adds two local versions of that clock: river or Overflow-mouth water after a major Great Miami event, and frozen pipes in pre-1900 homes during a cold snap. Either way, stop the water source, document the damage with photos, move dry belongings out of the wet zone, and call for inspection help while materials are still drying rather than after odor sets in.",
  },
];

export default function FranklinPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: "Mold Removal in Franklin, OH",
            description:
              "Mold remediation guidance in Franklin, Ohio: attic, basement, crawl space and black mold in a Great Miami River town, with inspections and published market pricing.",
            url: URL,
            areaServed: ["Franklin", "Carlisle", "Hunter", "Dayton", "Ohio"],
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
          { name: "Franklin" },
        ]}
      />

      <HubHero
        h1="Mold Remediation in Franklin, OH: River-Town Homes, Overflow Water"
        answer="Franklin is a Great Miami River town founded in 1796, with 11,758 residents and 68.8 percent of homes built before 1980. Its flood protection is unusual: the Franklin-Carlisle Overflow is designed to carry floodwater around the western edge of the city, and the Mackinaw west side already went under in 1913. Attic, basement, crawl space, and black mold help here starts with which bank a home sits on, how old the house is, and where the water came from."
      />

      <section className="trust-strip block" aria-label="Franklin mold facts">
        <div className="wrap">
          <div className="stat-row">
            <div className="stat reveal">
              <div className="num">11,758</div>
              <div className="lbl">residents in this Warren County river town</div>
              <div className="src">Source: Census Bureau 2024 estimate</div>
            </div>
            <div className="stat reveal" data-delay="1">
              <div className="num">68.8%</div>
              <div className="lbl">of Franklin homes built before 1980, median year built 1967</div>
              <div className="src">Source: ACS 2020 to 2024 estimates</div>
            </div>
            <div className="stat reveal" data-delay="2">
              <div className="num">3.7 mi</div>
              <div className="lbl">of levee maintained in Franklin, plus 1.7 miles of river channel</div>
              <div className="src">Source: Miami Conservancy District</div>
            </div>
            <div className="stat reveal" data-delay="3">
              <div className="num">24 to 48 hrs</div>
              <div className="lbl">for mold to start growing after water damage</div>
              <div className="src">Source: EPA guidance</div>
            </div>
          </div>
        </div>
      </section>

      <TownImageStrip />

      <section className="block" aria-labelledby="banks-h">
        <div className="wrap">
          <span className="eyebrow reveal">Franklin, Ohio</span>
          <h2 id="banks-h" className="reveal">
            Two Banks, Two Housing Eras, One River Between Them
          </h2>
          <p className="lede reveal">
            Franklin was founded in 1796 by General William C. Schenck and
            named for Benjamin Franklin, incorporated in 1814, and became a
            city in 1951. It held one of Warren County&apos;s first four
            post offices in 1805, and the 1805 log post office still stands
            as one of Ohio&apos;s oldest, moved in 1974 to River Street at
            5th Street. That age matters for mold work: Franklin is the
            oldest town in this Dayton-area set, and its housing carries
            layers that newer suburbs simply do not have.
          </p>
          <p className="reveal">
            The organizing geography is the river. Most of the city,
            including downtown, lies east of the Great Miami River. The
            Mackinaw district sits on the west bank. A local librarian
            quoted in a Franklin housing guide puts the split plainly:
            downtown and the east side hold most of the town&apos;s older
            homes, while across the Lion Bridge the west side is
            turn-of-the-century Victorians. The Mackinaw Historic District
            is on the National Register, mostly Queen Anne houses with
            Italianate, Second Empire, Colonial, and other styles mixed in,
            and it is one of four Franklin sites on the Register.
          </p>
          <p className="reveal">
            The canal and mill era built that stock. The Miami and Erie
            Canal followed the river, a pork slaughterhouse, barrel
            factory, sawmill, and distillery followed the canal, a railroad
            depot arrived in 1872, and by 1890 Franklin counted five paper
            mills. Mill-era prosperity put up substantial houses on both
            banks, and then two shocks interrupted the growth that might
            have replaced them: a bank crash in 1896 and the flood of
            1913. One result, visible on Mackinaw streets today, is that
            Victorian and early-1900s houses survived in unusual numbers,
            with their steep roofs, turrets, dormers, plaster ceilings, and
            old foundations intact.
          </p>
          <p className="reveal">
            Newer Franklin looks different. Guides name subdivisions such
            as Franklin Landing and Sycamore Glen, custom-built homes at
            Trails of Greycliff, and large-lot homes in the Clear Creek
            area, with ranch homes on spacious lawns toward Carlisle to the
            north and Hunter to the south. Those areas present the modern
            version of the mold problem: finished basements, builder-grade
            moisture details, and leaks hidden behind drywall. A Franklin
            page that treated a 1900 Queen Anne and a newer subdivision
            ranch as the same job would mislead both owners, so the
            sections below keep the two housing worlds separate.
          </p>
          <p className="reveal">
            Overall, ACS-based estimates put 68.8 percent of Franklin homes
            before 1980, with a median year built of 1967, the oldest city
            housing stock in Warren County in the regional comparison.
            That means original-era roofing details, flashing, gutters,
            plumbing, and basement waterproofing remain common across the
            older streets, while the newer subdivisions age into their
            first roof and plumbing failures. Either way, water finds the
            weak point first, and mold follows the water. Call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to talk through a specific Franklin home, bank, and water
            source.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="overflow-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Water Story</span>
          <h2 id="overflow-h" className="reveal">
            The Overflow: Flood Protection Designed to Spill
          </h2>
          <p className="lede reveal">
            Franklin is the only town in this set whose flood protection is
            designed to spill. The Great Miami channel through Franklin is
            very narrow. In the design flood, the channel carries about 80
            percent of the discharge, and the remaining flow passes around
            the western edge of the city across low-lying land. That
            bypass is the Franklin Overflow, also called the
            Franklin-Carlisle Overflow, and understanding it is the key to
            understanding basement water on the west side of town.
          </p>
          <p className="reveal">
            The Miami Conservancy District maintains 3.7 miles of levee and
            1.7 miles of river channel in Franklin, three levees in total.
            The design context shows why the bypass exists: the Official
            Plan Flood discharge at Franklin is 135,000 cubic feet per
            second, while the 1913 flood reached 267,000 cubic feet per
            second, roughly double. Regional mapping records Overflow flow
            in 1913 and 1959, and the modern reminder came in January
            2005, when the Great Miami overflowed its banks and flooded
            properties at the mouth of the Franklin-Carlisle Overflow. The
            stage reached 16.5 feet at the Second Street Bridge on January
            7, 2005, and a small further increase would have sent flow
            through the Overflow itself.
          </p>
          <p className="reveal">
            March 1913 remains the defining event. The town was
            devastated, seven deaths were reported at Franklin, and the
            west side suffered most: practically all Mackinaw houses were
            under water and eleven houses were swept away. Franklin Coated
            Paper, American Writing Paper, Franklin Wheel Works, and the
            Brown-Carson-Schieble works sustained great losses. MCD
            publishes 1913 flood-area and flood-depth maps for Franklin,
            which gives a present-day buyer or owner a practical tool:
            check a specific street on the 1913 depth map, then inspect
            the basement with that history in mind.
          </p>
          <p className="reveal">
            Clear Creek adds a second wet edge. It enters the Great Miami
            from the east near the south, downstream edge of the city, so
            Franklin has three distinct water edges to think about: the
            river channel and levees, the Overflow path around the west,
            and the Clear Creek mouth at the south. A basement that takes
            water only in big river events, and not in normal rain, is
            telling a different story from a basement that seeps after
            every storm. The first pattern points toward river stage,
            backwater, and the Overflow mouth. The second points toward
            grading, gutters, foundation joints, and drainage at the
            house. Sorting out which pattern applies is inspection work,
            and it decides what remediation has to fix.
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="seasons-h">
        <div className="wrap">
          <span className="eyebrow reveal">When It Happens</span>
          <h2 id="seasons-h" className="reveal">
            A Miami Valley Climate on a River-Town Housing Stock
          </h2>
          <p className="lede reveal">
            Franklin sits about 15 miles south of Dayton, so Dayton climate
            normals describe the pattern: humid continental weather, July
            highs around 86 degrees, about 41 inches of precipitation a
            year, spring as the wettest stretch, summer dew points in the
            mid-60s, and repeated cold snaps and thaws from December
            through March. There is no true dry season to reset a damp
            basement or a wet attic.
          </p>
          <p className="reveal">
            Winter works on the roofs. Tall, steep-roofed Queen Anne and
            Second Empire homes in Mackinaw are the local candidates for
            ice-dam leakage and attic condensation, written here as
            housing-stock guidance rather than documented incidence:
            complex rooflines, turrets, dormers, and valleys collect snow
            and meltwater, and homes built before insulation standards let
            warm indoor air reach cold roof boards. Spring works on the
            basements, when thaw and heavy rain arrive on already wet
            ground and the river and Clear Creek run high. Summer humidity
            then keeps below-grade spaces damp long after the water event
            itself has passed.
          </p>
          <p className="reveal">
            The practical calendar for a Franklin owner follows from that:
            check the attic when winter ends, check sump discharge,
            grading, and foundation entry points before spring rain, and
            check the basement again after any major river event, even one
            that stayed inside the levees. Mold can begin within 24 to 48
            hours of wetting, so the check that matters is the early one.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="services-h">
        <div className="wrap">
          <span className="eyebrow reveal">Services in Franklin</span>
          <h2 id="services-h" className="reveal">
            Franklin Mold Help, Shaped by Bank and Building Era
          </h2>
          <p className="lede reveal">
            Independent local remediation partners handle the hands-on work
            described below, with containment, removal, treatment, moisture
            correction, and verification as the standard sequence. Each
            service is framed by what Franklin homes actually present, from
            Mackinaw Victorians to newer subdivision basements.
          </p>

          <h3 className="reveal" style={{ marginTop: 32 }}>
            Franklin Attics: Steep Victorian Roofs Above Mackinaw
          </h3>
          <p className="reveal">
            Attic mold in a 1900 Queen Anne is a job no newer suburb can
            copy. Turrets, dormers, steep pitches, and old lath-and-plaster
            ceilings create leak points at flashing and valleys, while
            thin or uneven insulation and limited venting let condensation
            darken roof boards from below. Bathroom exhaust added decades
            after construction sometimes ends in the attic instead of
            outside it. Partner crews remove growth with HEPA-filtered
            equipment, treat affected surfaces, and address the cause,
            whether that cause is flashing, ventilation, air sealing, or
            exhaust routing, so the next cold snap does not restart the
            cycle.{" "}
            <Link className="more" href="/ohio/dayton/attic-mold-removal/">
              Attic mold help in the Dayton area <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/attic-mold-removal/">
              National attic mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Franklin Basements: Which Bank, Which Creek, Which Side of the Levee
          </h3>
          <p className="reveal">
            Basement work in Franklin starts with three location questions.
            Which bank: east-side older homes near downtown, or west-side
            Mackinaw houses in the documented 1913 footprint? Which creek:
            is Clear Creek near the south edge part of the picture? Which
            side of the levee and Overflow path does the property sit on,
            given that properties at the Overflow mouth flooded as
            recently as January 2005? River-town water tables, old
            foundation joints, sump condition, and discharge routing all
            feed into the answer. Remediation then follows the water:
            containment, removal of affected material, treatment, and a
            moisture correction matched to the source, because a basement
            dried without a source fix is a basement scheduled to regrow.{" "}
            <Link className="more" href="/ohio/dayton/basement-mold-removal/">
              Basement mold help in the Dayton area <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/basement-mold-removal/">
              National basement mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Dark Growth in Franklin: Historic Core Versus New Subdivision
          </h3>
          <p className="reveal">
            Black-colored growth means different things in different parts
            of Franklin. In the historic core, repeat high water near the
            Overflow mouth and paper-mill-era housing can leave growth
            behind plaster and in long-closed basement corners. In newer
            subdivisions, finished basements hide growth behind drywall
            after a sump failure, seep, or plumbing leak. Color alone does
            not identify Stachybotrys chartarum or any other species;
            testing settles that question. Either way, containment with
            negative-air pressure, careful removal, and clearance
            verification protect the rest of the home, and children or
            anyone with breathing trouble should stay out of the affected
            room until assessment is complete.{" "}
            <Link className="more" href="/ohio/dayton/black-mold-removal/">
              Black mold help in the Dayton area <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/black-mold-removal/">
              National black mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Franklin Crawl Spaces and Victorian Additions
          </h3>
          <p className="reveal">
            Crawl spaces are not the headline foundation story in Franklin,
            and no town-wide prevalence figure is claimed here. Where
            crawl spaces do appear, including under additions and porches
            on Victorian-era homes, summer humidity, damp soil, and
            plumbing leaks can keep them wet for months, and growth below
            the floor can feed musty odor into the rooms above. Partner
            remediation addresses the growth first, then the moisture,
            through vapor barrier, drainage correction, venting review,
            and dehumidification where appropriate. A crawl space that
            stays damp will simply regrow what was removed, so the
            moisture plan matters as much as the cleaning.{" "}
            <Link
              className="more"
              href="/ohio/dayton/crawl-space-mold-remediation/"
            >
              Crawl space mold help in the Dayton area <Icon name="arrow" />
            </Link>{" "}
            <Link
              className="more"
              href="/services/crawl-space-mold-remediation/"
            >
              National crawl space guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Buying or Renovating in Mackinaw: Inspection Before Assumptions
          </h3>
          <p className="reveal">
            Inspection and testing carry unusual weight in Franklin
            because so much value sits in old houses. A buyer looking at a
            Mackinaw Victorian benefits from the MCD 1913 flood-depth map,
            an Overflow and floodplain map check for west-side property,
            and a moisture inspection of basement, attic, and plaster
            walls before purchase. A renovator benefits from testing
            before opening plaster-era walls, so hidden growth is scoped
            rather than spread. Inspection maps moisture, samples air and
            surfaces where warranted, and ends with a written protocol and
            quote. If no mold is found, that finding gets stated plainly.{" "}
            <Link
              className="more"
              href="/ohio/dayton/mold-inspection-testing/"
            >
              Inspection and testing in the Dayton area{" "}
              <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/mold-inspection-testing/">
              National inspection guide <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="emergency-h">
        <div className="wrap">
          <span className="eyebrow reveal">Water Events</span>
          <h2 id="emergency-h" className="reveal">
            When the River Rises: Franklin Basement Water, Handled Early
          </h2>
          <p className="lede reveal">
            Franklin emergency mold work has a local shape: Overflow
            activation or near-activation events on the January 2005
            pattern, Clear Creek rises at the south edge, and frozen pipes
            in pre-1900 homes during cold snaps. This is the town where
            floodwater is supposed to go around, until it reaches a street
            at the mouth of the Overflow or a basement near the creek.
          </p>
          <p className="reveal">
            The first moves stay the same in every version. Stop the water
            source where a valve or shutoff allows it, keep people out of
            standing water near electrical equipment, photograph the
            damage for records, and move dry belongings, documents, and
            stored items out of the wet zone. Then call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            for inspection help, because mold can begin within 24 to 48
            hours and wet plaster, drywall, insulation, and flooring each
            dry on different schedules. Drying decisions made on day one
            decide how much material has to come out later.
          </p>
          <p className="reveal">
            River events add one Franklin-specific step: note the timing.
            Water that arrived with a high river stage, water that arrived
            with heavy local rain, and water that arrived during a thaw
            point to different sources and different fixes. That note,
            plus the MCD map check for the street, helps a remediation
            partner separate a one-time river event from a recurring
            drainage problem at the house.{" "}
            <Link className="more" href="/ohio/dayton/emergency-mold-removal/">
              Emergency mold help in the Dayton area <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/emergency-mold-removal/">
              National emergency mold guide <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="cost-h">
        <div className="wrap">
          <span className="eyebrow reveal">Published Market Ranges</span>
          <h2 id="cost-h" className="reveal">
            Franklin Mold Costs: Historic Homes Versus Subdivision Jobs
          </h2>
          <p className="lede reveal">
            Figures in this section are published market ranges, labeled as
            such, not a quote for a specific Franklin home. The market
            consensus across national pricing sources is $10 to $25 per
            square foot for professional remediation, with the average job
            landing around $2,254 to $2,368. An inspection of the actual
            house produces the exact written quote.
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
                  <td>Per square foot, all jobs</td>
                  <td>$10 to $25 / sq ft</td>
                  <td>Market consensus range; the unit most quotes are built on</td>
                </tr>
                <tr>
                  <td>Average whole job</td>
                  <td>About $2,254 to $2,368</td>
                  <td>National average across job sizes in published pricing data</td>
                </tr>
                <tr>
                  <td>Attic jobs</td>
                  <td>$1,000 to $4,000</td>
                  <td>Removal, treatment, and ventilation or air-sealing correction</td>
                </tr>
                <tr>
                  <td>Crawl space jobs</td>
                  <td>$1,500 to $4,000</td>
                  <td>Remediation plus moisture control measures</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            Franklin adds a cost split that newer towns do not have.
            Historic-home work can involve plaster, original woodwork, and
            preservation-district exteriors in Mackinaw, where careful
            containment and material handling take longer than standard
            drywall removal. Subdivision work in areas such as Franklin
            Landing or Sycamore Glen usually turns on finished-basement
            area, how much drywall and flooring must come out, and whether
            the sump, drainage, or plumbing source needs correction at the
            same time. Affected area, location in the home, moisture
            source repair, finished material removal, and verification
            testing move the final number in both cases. Any quote that
            ignores the water source deserves suspicion, on either bank.
          </p>
          <p className="reveal">
            <Link className="more" href="/services/mold-removal-cost/">
              National mold cost guide <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/ohio/dayton/mold-removal-cost/">
              Dayton area mold cost page <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/tools/mold-cost-calculator/">
              Mold cost calculator <Icon name="arrow" />
            </Link>
          </p>
          <p className="disclaimer reveal">
            Ranges: published national market data. Franklin pricing is
            confirmed at inspection, with a written quote before work
            begins.
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="checklist-h">
        <div className="wrap">
          <span className="eyebrow reveal">Start With a Walk-Through</span>
          <h2 id="checklist-h" className="reveal">
            The Mold Self-Inspection Checklist, Franklin Edition
          </h2>
          <p className="lede reveal">
            Before calling anyone, a structured walk-through helps a
            Franklin owner separate a cosmetic spot from a water problem.
            The{" "}
            <Link href="/checklist/">
              <strong>Mold Self-Inspection Checklist</strong>
            </Link>{" "}
            walks room by room through the checks that matter: attic roof
            boards and insulation, basement walls and sump condition,
            bathroom exhaust routing, plumbing under sinks, and the
            musty-odor test after rain. In Franklin, add three local
            checks to that list: the MCD 1913 flood-depth map for the
            street, the Overflow path relative to the property, and Clear
            Creek proximity for south-end homes.
          </p>
          <p className="reveal">
            Supporting tools and guides on this site go deeper on specific
            questions: the{" "}
            <Link href="/tools/mold-identifier/">mold identifier</Link> for
            growth that needs a closer look, the{" "}
            <Link href="/tools/humidity-log/">humidity log</Link> for
            basement damp that comes and goes with the seasons, the{" "}
            <Link href="/tools/flood-planner/">flood planner</Link> for
            river-event preparation, and guides on{" "}
            <Link href="/guides/buying-home/">buying a home</Link>,{" "}
            <Link href="/guides/selling-home/">selling a home</Link>, and{" "}
            <Link href="/guides/room-by-room/">room-by-room checks</Link>.
            A checklist finding plus a map check makes the inspection call
            far more productive.
          </p>
          <p className="reveal">
            Nearby town pages cover the same river corridor from different
            angles:{" "}
            <Link href="/ohio/dayton/springboro/">Springboro</Link> to the
            northeast, <Link href="/ohio/dayton/lebanon/">Lebanon</Link>{" "}
            to the east, and{" "}
            <Link href="/ohio/dayton/miamisburg/">Miamisburg</Link> along
            the Great Miami to the north. The wider area sits under the{" "}
            <Link href="/ohio/dayton/">Dayton hub</Link>.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="nearby-h">
        <div className="wrap">
          <span className="eyebrow reveal">Nearby Communities</span>
          <h2 id="nearby-h" className="reveal">
            Carlisle and Hunter: Franklin&apos;s Overflow and Township Neighbors
          </h2>
          <h3 className="reveal" style={{ marginTop: 28 }}>
            Carlisle, on the Franklin-Carlisle Overflow Flood Path
          </h3>
          <p className="reveal">
            Carlisle, a community of 5,855 residents across Warren and
            Montgomery counties with 54.5 percent of homes built before
            1980 and a median year built of 1978, shares Franklin&apos;s
            defining water feature: the Franklin-Carlisle Overflow flood
            path along the Great Miami River. A Carlisle basement that
            takes water in a major river event deserves the same sequence
            as a west-side Franklin basement: map check, moisture
            inspection, drying, then remediation scoped to the source.
            Ranch homes on spacious lawns run along the corridor toward
            Carlisle north of Franklin, and finished lower levels there
            hide leak damage the same way subdivision basements do. For
            Carlisle mold inspection or basement help, call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            or start with the{" "}
            <Link href="/ohio/dayton/basement-mold-removal/">
              Dayton area basement mold page
            </Link>
            .
          </p>
          <h3 className="reveal" style={{ marginTop: 28 }}>
            Hunter, the Franklin Township Community South of Town
          </h3>
          <p className="reveal">
            Hunter is a Franklin Township census-designated place of 3,363
            residents south of Franklin, with 53.8 percent of homes built
            before 1980, in the Great Miami and Clear Creek area of the
            township. Ranch homes with spacious lawns characterize the
            approach toward Hunter, and Franklin City Schools even run a
            Hunter elementary building for second graders, a sign of how
            closely the community ties into Franklin daily life. Basement
            seepage, attic moisture, and finished-basement growth in
            Hunter homes follow the same inspection-first pattern: find
            the water, scope the growth, then remediate. For Hunter mold
            help, call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            or review{" "}
            <Link href="/ohio/dayton/mold-inspection-testing/">
              inspection and testing in the Dayton area
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="areas-h">
        <div className="wrap">
          <span className="eyebrow reveal">Franklin Neighborhoods</span>
          <h2 id="areas-h" className="reveal">
            From Mackinaw to the Clear Creek Area
          </h2>
          <p className="lede reveal">
            Franklin locals navigate by a short list of names: Mackinaw on
            the west bank with its National Register Victorians, downtown
            and the east side along Main Street and the riverfront, the
            Lion Bridge crossing with its bronze lion statues as the
            mental divider between banks, the Clear Creek area at the
            south with golf-course views and large yards, Franklin
            Landing, Sycamore Glen, Trails of Greycliff, and the Arlington
            Avenue area near Schenck Elementary. Landmarks include the
            1805 log post office, the Harding Museum in a 1901 Colonial
            Revival house on Park Avenue, the Great Miami River
            Recreational Trail, the Franklin Farmers Market, and the JD
            Legends entertainment complex.
          </p>
          <p className="reveal">
            Franklin City Schools serve about 2,600 students across
            Schenck, Gerke, Hunter, Franklin Intermediate, the junior
            high, and the high school, and local teams are the Wildcats.
            For a homeowner, the useful translation of all that local
            geography is simple: the neighborhood name predicts the
            housing era, the housing era predicts the likely water paths,
            and the water paths predict where mold inspection should start.
            A Mackinaw inspection starts with flood history and plaster. A
            Clear Creek area inspection starts with creek proximity,
            grading, and the finished basement. A downtown east-side
            inspection starts with age: old flashing, old plumbing, old
            foundation joints.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">Franklin Questions</span>
          <h2 id="faq-h" className="reveal">
            Franklin Mold Questions, Answered
          </h2>
          <div className="reveal" style={{ marginTop: 24, maxWidth: 860 }}>
            <FaqAccordion items={FAQS} />
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            <Link className="more" href="/ohio/dayton/">
              See all of Dayton <Icon name="arrow" />
            </Link>
          </p>
          <p className="disclaimer reveal" style={{ marginTop: 18 }}>
            Disclosure: MoldMelt is a referral and information service.
            Remediation work in Franklin, Carlisle, and Hunter is performed
            by independent local partner companies, and pricing is
            confirmed in a written quote from the partner before work
            begins.
          </p>
        </div>
      </section>

      <CtaBand
        title="Mold Inspection Help in Franklin"
        sub="Call to discuss the mold, the water source, and a written quote for the home."
      />
    </>
  );
}
