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
 * TROTWOOD TOWN PAGE, /ohio/dayton/trotwood/
 * Bespoke town page built 2026-12-25 from
 * dayton-hyperlocal-2026-12-25/packs/trotwood-pack.md and the missing
 * towns map. A static route here takes precedence over the generic
 * app/[state]/[city]/[page] town template.
 *
 * Every local fact below comes from that pack. Anything the pack
 * flagged TO CONFIRM is deliberately absent: no single official 2019
 * tornado damage count (published figures differ), no Wolf Creek
 * flood dates, levee or FEMA zone claims, no foundation-type split,
 * no rural well or septic claim, no median home price, no current
 * employer list, and no rebuilding-completion status. Housing
 * vintage figures are the map figures (ACS 2020-2024 via the map).
 * Cost figures are published market ranges, labeled as such. No
 * invented review, rating, address, price, customer, or job story.
 */

export const revalidate = 3600;

const URL = `${siteConfig.siteUrl}/ohio/dayton/trotwood/`;

export const metadata: Metadata = {
  // `absolute` bypasses the layout title template so the rendered
  // title carries a single brand mention.
  title: {
    absolute: "Mold Remediation in Trotwood, OH | MoldMelt",
  },
  description:
    "Mold help in Trotwood, OH: 85.1% of homes predate 1980 and Wolf Creek runs through town. Attic, basement, crawl space and black mold guidance.",
  alternates: { canonical: URL },
};

const FAQS: { q: string; aHtml: string }[] = [
  {
    q: "A Trotwood house was rebuilt after the 2019 tornado. Could mold be hidden in the walls?",
    aHtml:
      "Yes, and Trotwood is one of the few Dayton-area towns where that question has a specific date behind it. On the night of May 27, 2019, an EF4 tornado struck Trotwood at about 11 p.m., with the northwest portion of the city hit hardest and apartment complexes destroyed. Where wind opened a roof or wall and rain got in before repairs closed the building up, moisture can sit inside a wall cavity long after the new siding and drywall look finished. A musty smell in a rebuilt or repaired home, staining that returns after repainting, or a room that never quite dries out after rain are all reasons to have moisture readings taken before assuming the repair solved everything.",
  },
  {
    q: "What should a buyer check before purchasing a vacant or foreclosure-era home in Trotwood?",
    aHtml:
      "Trotwood was hit hard by the 2008 foreclosure crisis, and a city housing renovation program has worked on troubled properties since 2013. A house that sat vacant through Ohio winters can carry burst-pipe damage, a failed sump, roof leaks nobody caught, and mold growth that only shows once the heat comes back on. Testing and moisture mapping before purchase, or as a condition of purchase, turn that unknown into a written scope: where growth is, how much material is affected, and what the moisture source is. That written picture matters more than a visual walk-through, because the expensive problems in a long-vacant house are usually behind finished surfaces.",
  },
  {
    q: "Wolf Creek runs near the backyard. Does that mean basement seepage after rain?",
    aHtml:
      "Not automatically, and no flood-zone claim is made for any specific Trotwood address on this page. Wolf Creek, a Great Miami River tributary, runs through Trotwood, and homes near the creek corridor can see higher soil moisture against older block basement walls after sustained rain. The practical check is at the wall itself: white mineral deposits, damp patches that appear after storms, musty odor in the lowest corners, and grading that sends roof water toward the foundation instead of away from it. Address-level flood questions belong on the official flood maps for that parcel, not on a town page.",
  },
  {
    q: "Why does a split-level lower level in Trotwood smell musty after storm damage?",
    aHtml:
      "Split-levels and bi-levels are typical Trotwood housing stock, and the lower level sits partly below grade, where soil moisture, foundation seepage, and any water that entered during storm damage all collect. Finished lower levels hide the evidence behind paneling, drywall, and carpet pad, so odor is often the first and only signal. Moisture readings on the below-grade walls, a check of the sump and drainage, and a look at where downspouts discharge usually explain the smell faster than air fresheners or a dehumidifier alone.",
  },
  {
    q: "Mold shows up in a Trotwood apartment. Whose problem is it, tenant or landlord?",
    aHtml:
      "Responsibility usually turns on the moisture source and the lease. A roof leak, plumbing failure, or building-envelope problem is generally a property-owner repair, while day-to-day ventilation and reporting leaks promptly sit with the occupant. Maison Hills, renovated with more than 230 units after the tornado, is a reminder that Trotwood has a real apartment stock alongside its single-family homes. Document the growth with dated photos, report it in writing, and keep copies. The tenant-rights guide linked from this page walks through the Ohio picture in more detail.",
  },
  {
    q: "A new Wolf Creek Run or Moss Creek home has mold. Does a builder warranty cover it?",
    aHtml:
      "That depends on the warranty paperwork and the cause. Wolf Creek Run, with more than 260 detached homes planned and built in phases, and Moss Creek are Trotwood's newest subdivisions, sitting alongside a housing stock where 85.1% of homes predate 1980. Mold from a construction defect, such as a flashing error or a plumbing joint that was never right, is a different conversation from mold after a homeowner-side leak. An inspection report that identifies the moisture source in writing is the document that makes either conversation productive.",
  },
  {
    q: "How much does mold removal cost in Trotwood?",
    aHtml:
      "Published market ranges put professional remediation at $10 to $25 per square foot, with metro sources also quoting $500 to $10,000 or more by job type and location. Those are market ranges, not a price for a specific Trotwood home. The affected area, the location in the house, how much finished material has to come out, and whether the moisture source needs repair all move the final number. An inspection produces the exact written price once those factors are known.",
  },
  {
    q: "Ice dams form on a Trotwood Foursquare every winter. How fast does attic mold follow?",
    aHtml:
      "Miami Valley freeze and thaw cycles build ice dams at the eaves, and older Trotwood homes, including American Foursquares and ranches with decades-old insulation, lose more heat into the attic, which makes damming worse. Meltwater backed up behind the dam can wet the roof deck and attic insulation repeatedly through a single winter. Mold can establish on damp wood and dust in the attic within weeks of repeated wetting, which is why a ceiling stain near an exterior wall in February deserves an attic check rather than a coat of paint in spring.",
  },
  {
    q: "Is testing worth it for a musty smell years after a tornado repair?",
    aHtml:
      "When growth is visible, remediation is the step. When the only evidence is odor, testing and moisture mapping earn their place, because they locate the source instead of guessing at it. In Trotwood that distinction carries extra weight: post-tornado water intrusion hidden in walls, long-vacant foreclosure-era homes, and older block basements near the Wolf Creek corridor can all produce smell without a visible colony. A written protocol from an inspection tells a homeowner what to open, what to remove, and what to leave alone.",
  },
];

export default function TrotwoodPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: "Mold Removal in Trotwood, OH",
            description:
              "Mold remediation in Trotwood, Ohio: attic, basement, crawl space and black mold in an older housing stock along Wolf Creek, with inspections and published market pricing.",
            url: URL,
            areaServed: ["Trotwood", "Dayton", "Ohio"],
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
          { name: "Trotwood" },
        ]}
      />

      <HubHero
        h1="Mold Remediation in Trotwood, OH: Older Homes, Wolf Creek Water"
        answer="Trotwood has one of the oldest housing stocks in the Dayton area: 85.1% of homes were built before 1980, with a median build year of 1963, and Wolf Creek runs through the middle of the city. Add the May 27, 2019 EF4 tornado, foreclosure-era vacancies, and Miami Valley freeze and thaw winters, and mold in Trotwood usually traces back to a specific water event. MoldMelt connects homeowners with certified local mold specialists serving the Dayton, Ohio area."
      />

      {/* Trotwood by the numbers */}
      <section className="trust-strip block" aria-label="Trotwood mold facts">
        <div className="wrap">
          <div className="stat-row">
            <div className="stat reveal">
              <div className="num">23,073</div>
              <div className="lbl">residents, 2024 estimate</div>
              <div className="src">Source: Census Bureau estimate</div>
            </div>
            <div className="stat reveal" data-delay="1">
              <div className="num">85.1%</div>
              <div className="lbl">of Trotwood homes built before 1980</div>
              <div className="src">Source: ACS 2020-2024 housing data</div>
            </div>
            <div className="stat reveal" data-delay="2">
              <div className="num">1963</div>
              <div className="lbl">median construction year of a Trotwood home</div>
              <div className="src">Source: ACS 2020-2024 housing data</div>
            </div>
            <div className="stat reveal" data-delay="3">
              <div className="num">2019</div>
              <div className="lbl">
                the Memorial Day EF4 tornado that struck Trotwood on May 27
              </div>
              <div className="src">Source: city and storm records</div>
            </div>
          </div>
        </div>
      </section>

      <TownImageStrip />

      {/* 1, A mill town that became a city of older suburbs */}
      <section className="block" aria-labelledby="story-h">
        <div className="wrap">
          <span className="eyebrow reveal">Trotwood, Ohio</span>
          <h2 id="story-h" className="reveal">
            From a Wolf Creek Mill Site to a City of Mid-Century Homes
          </h2>
          <p className="lede reveal">
            Trotwood started at the water. A mill stood on the north
            fork of Wolf Creek from 1824, the settlement was platted
            as Higgins Station in 1854, and the name changed in 1866
            to Trotwood, after Aunt Betsey Trotwood in Charles
            Dickens&apos; David Copperfield. The village incorporated
            in 1901 out of Madison Township, became a city in 1971,
            and merged with the township in 1996, a merger that added
            farms, golf courses, and rural estates to what had been a
            compact village. The Townview neighborhood remains
            completely surrounded by Dayton, a Trotwood island inside
            the larger city to the east.
          </p>
          <p className="reveal">
            That history explains the housing a mold inspection meets
            here. Most Trotwood homes are mid-20th-century builds:
            bi-levels, ranch-style houses, American Foursquares, and
            split-levels, spread across roughly 30 square miles of
            west Montgomery County. With 85.1% of homes built before
            1980 and a median build year of 1963, Trotwood carries
            the oldest housing share of the newer Dayton-area town
            pages on this site. Roofs have been replaced at least
            once, plumbing and insulation are often original or
            second-generation, and finished lower levels in
            split-levels and bi-levels put drywall and carpet against
            below-grade walls that were never designed to stay
            perfectly dry.
          </p>
          <p className="reveal">
            Newer building exists, and it changes the questions
            rather than removing them. Wolf Creek Run has more than
            260 detached homes, with 38 lots completed by D.R. Horton
            in 2021 and an extension of 160 more planned. Moss Creek
            has added new starts, and the Maison Hills apartments
            were renovated across more than 230 units after the
            tornado. A page for Trotwood therefore has to speak to
            two towns at once: the 1963-median house with its third
            roof and aging block basement, and the new subdivision
            home where the first leak is a warranty question.
          </p>
        </div>
      </section>

      {/* 2, The tornado */}
      <section className="block alt" aria-labelledby="tornado-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Storm That Defines the Town</span>
          <h2 id="tornado-h" className="reveal">
            May 27, 2019: The Night Trotwood Still Repairs From
          </h2>
          <p className="lede reveal">
            Late on Memorial Day, May 27, 2019, an EF4 tornado struck
            Trotwood at about 11 p.m., roughly half an hour after the
            warning. The northwest portion of the city took the
            hardest hit, apartment complexes were destroyed, and
            hundreds of properties were damaged or destroyed.
            Published damage counts differ between sources, so no
            single figure is claimed here. What is not in dispute is
            the shape of the event: a violent nighttime tornado
            through an older suburb, followed by years of repair and
            rebuilding street by street.
          </p>
          <p className="reveal">
            For mold, the tornado matters in a specific mechanical
            way. Wind that lifts shingles, opens a roof deck, or
            breaches a wall lets rain into places that were never
            meant to get wet: wall cavities, attic insulation,
            ceiling assemblies, and the space behind new drywall
            installed during repairs. If a building was closed back
            up before those hidden materials dried fully, growth can
            establish out of sight and announce itself years later as
            odor, returning stains, or a room that feels damp after
            every storm. Repair quality varies house by house, which
            is why a musty smell in a repaired northwest Trotwood
            home deserves moisture readings rather than reassurance.
          </p>
          <p className="reveal">
            The tornado also sits on top of an older layer of housing
            stress. The 2008 foreclosure crisis hit Trotwood hard,
            and from 2013 a city housing renovation program has
            worked through troubled properties. Long-vacant homes,
            whether vacant from foreclosure or from storm damage,
            share a mold profile: small leaks run for months, sumps
            stop, pipes freeze, and nobody notices until a buyer, a
            tenant, or a returning owner turns the heat on. Inspection
            and testing carry unusual weight in Trotwood for exactly
            that reason.
          </p>
        </div>
      </section>

      {/* 3, Wolf Creek */}
      <section className="block" aria-labelledby="creek-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Water Through Town</span>
          <h2 id="creek-h" className="reveal">
            Wolf Creek, Poplar Run, and the Basements Near Them
          </h2>
          <p className="lede reveal">
            Wolf Creek, a tributary of the Great Miami River, runs
            through Trotwood, joined by Poplar Run near the Wolf
            Creek Mound, an Adena earthwork. Sycamore State Park,
            described as the only state park in Montgomery County,
            lies along the creek, and Madison Lakes Park and the Wolf
            Creek Trail give the water a daily presence in town life.
            The creek is scenery, fishing, and trail frontage. It is
            also the reason soil moisture against older basement
            walls deserves respect in the neighborhoods near its
            corridor.
          </p>
          <p className="reveal">
            Honesty matters here: no Wolf Creek flood dates, levee
            claims, or flood-zone boundaries for Trotwood are
            published on this page, because the research behind it
            did not verify them. What can be said plainly is the
            mechanism. Older block basement walls, clay soils that
            press against foundations through Miami Valley wet and
            dry cycles, downspouts discharging at the foundation, and
            grading that has settled toward the house over sixty
            years all push water to the same place. A basement that
            weeps after sustained rain near the creek corridor is
            telling a story about soil, walls, and drainage first,
            and mold second. Fixing only the visible growth without
            the water path invites the same growth back next season.
          </p>
          <p className="reveal">
            Winter adds the attic half of the picture. Freeze and
            thaw cycles build ice dams at the eaves of Trotwood
            Foursquares and ranches, especially where older insulation
            lets house heat escape into the attic and melt snow from
            below. Meltwater backed up behind a dam wets the roof
            deck repeatedly, and attic mold follows that wetting.
            Between Wolf Creek soil moisture below and ice dams
            above, a 1960s Trotwood house can be taking on water at
            both ends in the same season.
          </p>
        </div>
      </section>

      {/* 4, Services, localized */}
      <section className="block alt" aria-labelledby="services-h">
        <div className="wrap">
          <span className="eyebrow reveal">Services in Trotwood</span>
          <h2 id="services-h" className="reveal">
            Every Mold Service, Shaped by Trotwood Housing
          </h2>
          <p className="lede reveal">
            MoldMelt connects homeowners with certified local mold
            specialists serving the Dayton, Ohio area. The protocol
            is consistent: containment, removal, treatment, moisture
            correction, and verification. What changes in Trotwood is
            where the water came from, and each service below is
            framed around the local answer to that question.
          </p>

          <h3 className="reveal" style={{ marginTop: 32 }}>
            Attic Growth in Foursquares, Ranches, and Tornado-Repaired Roofs
          </h3>
          <p className="reveal">
            Trotwood attics carry three overlapping risks: ice dams
            on older Foursquares and ranches with thin insulation,
            roof decks that have carried several generations of
            shingles since the 1960s, and storm repairs from 2019
            whose quality varies by house. Attic work here starts by
            tracing the water path, from lifted shingles and valley
            failures to bathroom fans venting into the attic, then
            removes growth from the deck and framing with
            HEPA-filtered equipment, treats the surface, and corrects
            ventilation and air sealing so the next freeze and thaw
            cycle does not restart the problem.{" "}
            <Link className="more" href="/ohio/dayton/attic-mold-removal/">
              Attic mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/attic-mold-removal/">
              Attic mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Basements Along the Wolf Creek Corridor and in Split-Level Lower Levels
          </h3>
          <p className="reveal">
            Older block basements, finished split-level and bi-level
            lower levels, and homes near the Wolf Creek corridor are
            the recurring Trotwood basement picture. Seepage through
            mortar joints, sump failures in houses that sat vacant,
            and carpet and drywall installed against below-grade walls
            all feed growth that hides until odor gives it away.
            Basement remediation here pairs removal and treatment with
            the water correction the house actually needs: grading,
            downspout discharge, sump and drainage condition, and
            wall repair where joints have opened.{" "}
            <Link className="more" href="/ohio/dayton/basement-mold-removal/">
              Basement mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/basement-mold-removal/">
              Basement mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Black Growth After Tornado Water Intrusion and Long Vacancies
          </h3>
          <p className="reveal">
            Stachybotrys chartarum, the mold behind the black mold
            label, favors materials that stay wet for a long time:
            drywall paper, ceiling tile, and insulation soaked by a
            roof breach or a slow plumbing leak. Trotwood supplies
            that condition in two specific ways, post-tornado water
            intrusion hidden inside repaired walls and long-vacant
            foreclosure-era homes where a small leak ran unnoticed
            for months. Work on suspected black mold runs under
            containment with negative-air pressure, removes affected
            material rather than painting over it, and verifies the
            space before it returns to use. Visible black growth in a
            bedroom or a child&apos;s room is a reason to keep that
            room closed off until it has been assessed.{" "}
            <Link className="more" href="/ohio/dayton/black-mold-removal/">
              Black mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/black-mold-removal/">
              Black mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Crawl Spaces Under Ranch Additions and Rural-Edge Homes
          </h3>
          <p className="reveal">
            The 1996 merger added farms and rural estates to Trotwood,
            and ranch additions across the older subdivisions often
            sit on crawl spaces even where the main house has a full
            basement. No town-level count of foundation types exists,
            so no statistic is claimed here. The practical point
            stands on its own: a damp crawl space under an addition
            feeds odor and moisture into the rooms above it, and
            remediation that ignores ground moisture, venting, and
            drainage under the addition will not hold. Encapsulation
            and dehumidification are the usual moisture corrections
            once growth is removed.{" "}
            <Link
              className="more"
              href="/ohio/dayton/crawl-space-mold-remediation/"
            >
              Crawl space mold remediation in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link
              className="more"
              href="/services/crawl-space-mold-remediation/"
            >
              Crawl space mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Inspection and Testing for Rebuilt, Vacant, and New-Build Homes
          </h3>
          <p className="reveal">
            Three Trotwood purchases argue for testing before
            assumptions: a home repaired or rebuilt after the 2019
            tornado, a foreclosure-era house that sat vacant, and a
            new Wolf Creek Run or Moss Creek build where a warranty
            conversation needs a documented moisture source. A
            certified inspection maps moisture, samples air and
            surfaces where warranted, and ends with a written
            remediation protocol. Visible growth means remediation;
            odor without a visible source, a real-estate transaction,
            or a warranty dispute means test first and let the report
            locate the problem.{" "}
            <Link
              className="more"
              href="/ohio/dayton/mold-inspection-testing/"
            >
              Mold inspection and testing in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/mold-inspection-testing/">
              Inspection and testing guide <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      {/* 5, Emergency, localized */}
      <section className="block" aria-labelledby="emergency-h">
        <div className="wrap">
          <span className="eyebrow reveal">When Water Gets In</span>
          <h2 id="emergency-h" className="reveal">
            Storm Breaches, Wolf Creek High Water, and Burst Pipes in Empty Houses
          </h2>
          <p className="lede reveal">
            Emergency mold work in Trotwood starts with the water
            events this town actually has: a storm that opens a roof
            or wall, Wolf Creek running high against the low ground
            near its corridor, and pipes bursting in vacant homes
            during a hard freeze. Mold can begin growing on wet
            building materials within days, so the sequence matters:
            stop the water, dry what can be dried, and get wet
            drywall, insulation, and carpet assessed before growth
            establishes inside assemblies that look dry from the room.
          </p>
          <p className="reveal">
            The 2019 tornado taught Trotwood the cost of the slow
            version of that sequence. Homes closed back up over damp
            wall cavities carried the problem forward for years.
            After any new water entry, photograph the damage before
            cleanup, keep wet materials from being sealed behind new
            finishes, and call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to reach a certified local mold specialist serving the
            Dayton, Ohio area. Insurance documentation and a written
            scope from the first visit make the claim conversation
            and the repair conversation the same conversation.
          </p>
          <p className="reveal">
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
      <section className="block alt" aria-labelledby="cost-h">
        <div className="wrap">
          <span className="eyebrow reveal">Published Market Ranges</span>
          <h2 id="cost-h" className="reveal">
            What Mold Work Costs, Framed for Trotwood Homes
          </h2>
          <p className="lede reveal">
            The figures below are published market ranges, not a
            price list for a specific Trotwood address. National
            pricing sources put professional remediation at $10 to
            $25 per square foot, and metro sources quote $500 to
            $10,000 or more by job type and location. An inspection
            produces the exact written price for a given home once
            the affected area, the location, and the moisture source
            are known.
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
                  <td>$10 to $25 / sq ft</td>
                  <td>
                    Published market consensus range; the unit most
                    written quotes are built on
                  </td>
                </tr>
                <tr>
                  <td>Metro range by job type</td>
                  <td>$500 to $10,000+</td>
                  <td>
                    Metro-source range by type and location; a small
                    attic patch at the low end, a finished lower level
                    or multi-room job at the high end
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            Trotwood specifics move a job within those ranges. A
            split-level lower level with finished walls against
            below-grade block costs more to open, remove, and rebuild
            than an unfinished basement corner. Post-tornado wall
            cavities may need targeted opening in several rooms.
            Insurance may or may not respond depending on the water
            source and the policy, which is one more reason the
            written scope and dated photos matter from day one. The{" "}
            <Link href="/tools/mold-cost-calculator/">
              mold cost calculator
            </Link>{" "}
            turns area and location into a planning estimate before
            any inspection is booked.
          </p>
          <p className="reveal">
            <Link className="more" href="/ohio/dayton/mold-removal-cost/">
              Mold removal cost in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/mold-removal-cost/">
              Mold removal cost guide <Icon name="arrow" />
            </Link>
          </p>
          <p className="disclaimer reveal">
            Ranges: published national market data plus metro-source
            ranges, labeled as market ranges. Trotwood pricing for a
            specific home is confirmed in writing after inspection.
          </p>
        </div>
      </section>

      {/* 7, Neighborhoods */}
      <section className="block" aria-labelledby="areas-h">
        <div className="wrap">
          <span className="eyebrow reveal">Trotwood Neighborhoods</span>
          <h2 id="areas-h" className="reveal">
            Olde Town to Wolf Creek Run: One City, Several Housing Eras
          </h2>
          <p className="lede reveal">
            Trotwood neighborhoods map closely onto its mold
            questions. Olde Town and the Main Street corridor carry
            the oldest stock, where Foursquares and early homes meet
            ice dams and aging basements. Townview, the neighborhood
            completely surrounded by Dayton, shares the older
            mid-century profile. The northwest tornado zone carries
            the repair-history questions. Wolf Creek Run and Moss
            Creek carry the new-build warranty questions, and Maison
            Hills carries the apartment questions, from renovated
            units to landlord and tenant responsibilities.
          </p>
          <p className="reveal">
            Landmarks anchor the same map. Sycamore State Park and
            Madison Lakes Park sit along the Wolf Creek corridor.
            Hara Arena, closed in 2016, was the former home of the
            Dayton Hamvention and remains a reference point locals
            use for directions. The Trotwood-Madison School District
            runs a centralized campus on North Union Road with
            Madison Park Elementary to the south, and golf at Moss
            Creek, Graywolf, and Hara Greens fills part of the rural
            acreage the 1996 merger brought into the city. A
            specialist serving Trotwood reads an address against that
            map: era, foundation, water path, and storm history
            before a single wall is opened.
          </p>
        </div>
      </section>

      {/* 8, Checklist, tools, guides */}
      <section className="block alt" aria-labelledby="tools-h">
        <div className="wrap">
          <span className="eyebrow reveal">Start With Evidence</span>
          <h2 id="tools-h" className="reveal">
            Check the House Before Booking Anyone
          </h2>
          <p className="lede reveal">
            The{" "}
            <Link href="/checklist/">
              <strong>Mold Self-Inspection Checklist</strong>
            </Link>{" "}
            walks a Trotwood homeowner room by room: attic deck and
            eaves after a thaw, below-grade walls in the split-level
            lower level, sump and downspout discharge after rain, and
            the wall cavities a tornado repair closed up. Notes and
            dated photos from that walk make any later inspection
            faster and any written quote more accurate.
          </p>
          <p className="reveal">
            Three tools pair well with the checklist. The{" "}
            <Link href="/tools/moisture-detective/">moisture detective</Link>{" "}
            helps trace a stain or odor back to a likely water path.
            The <Link href="/tools/mold-identifier/">mold identifier</Link>{" "}
            helps sort visible growth by appearance and location
            before anyone disturbs it. The{" "}
            <Link href="/tools/humidity-log/">humidity log</Link> tracks
            whether a basement or lower level stays damp enough,
            long enough, to support growth between rain events.
          </p>
          <p className="reveal">
            Two guides cover the Trotwood decisions that follow.{" "}
            <Link href="/guides/buying-home/">
              Buying a home with mold questions
            </Link>{" "}
            fits foreclosure-era purchases and rebuilt tornado homes,
            where testing conditions belong in the offer.{" "}
            <Link href="/guides/tenant-rights-mold/">
              Tenant rights and mold
            </Link>{" "}
            fits Maison Hills and other Trotwood apartments, where
            documenting growth and reporting it in writing protects
            both sides of the lease.
          </p>
        </div>
      </section>

      {/* 9, Neighbors */}
      <section className="block" aria-labelledby="neighbors-h">
        <div className="wrap">
          <span className="eyebrow reveal">Nearby Pages</span>
          <h2 id="neighbors-h" className="reveal">
            Trotwood Sits Inside the Wider Dayton Picture
          </h2>
          <p className="lede reveal">
            Trotwood borders Dayton to the east, with Townview
            surrounded by the city outright, and the{" "}
            <Link href="/ohio/dayton/">Dayton hub page</Link> covers
            the metro-wide picture: service pages, cost framing, and
            the flood and storm history the whole Miami Valley
            shares. Northwest neighbors{" "}
            <Link href="/ohio/dayton/clayton/">Clayton</Link> and{" "}
            <Link href="/ohio/dayton/englewood/">Englewood</Link> carry
            their own housing eras and Stillwater River stories, and
            each page is written from that town&apos;s own facts
            rather than copied from this one.
          </p>
          <p className="disclaimer reveal">
            Partner disclosure: MoldMelt is a referral and information
            service. MoldMelt connects homeowners with certified local
            mold specialists serving the Dayton, Ohio area, and
            publishes local guidance and published market ranges so a
            homeowner can judge a written quote against evidence.
            Call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to be connected.
          </p>
        </div>
      </section>

      {/* 10, FAQ */}
      <section className="block alt" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">Trotwood Questions</span>
          <h2 id="faq-h" className="reveal">
            Trotwood Mold Questions, Answered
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
        title="Mold Inspection in Trotwood"
        sub="A certified local mold specialist serving the Dayton, Ohio area can map the moisture, scope the job, and put the price in writing."
      />
    </>
  );
}
