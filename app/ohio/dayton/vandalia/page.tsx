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
 * VANDALIA TOWN PAGE, /ohio/dayton/vandalia/
 * Bespoke town page built 2026-12-25 from the hyper-local research pack
 * (dayton-hyperlocal-2026-12-25/packs/vandalia-pack.md). Every local
 * fact below comes from that pack. Pack items flagged TO CONFIRM are
 * deliberately absent as fact: no founding or incorporation dates, no
 * median build year, no foundation split statistic, no floodplain
 * claim for specific streets, no EF rating for the 2019 Vandalia
 * tornado damage, and no current-status claim for announced airport
 * employers. The 30-buildings figure is attributed to WHIO reporting
 * via Weather.com. Cost figures are published market ranges, labeled
 * as such. MoldMelt connects homeowners with certified partner
 * specialists; partner language only on this page.
 */

export const revalidate = 3600;

const URL = `${siteConfig.siteUrl}/ohio/dayton/vandalia/`;

export const metadata: Metadata = {
  title: {
    absolute: "Mold Remediation in Vandalia, OH | MoldMelt",
  },
  description:
    "Mold remediation in Vandalia, OH: 70.2% of homes predate 1980, plus 2019 storm roof history. Attic, basement, crawl space, black mold, inspection.",
  alternates: { canonical: URL },
};

const FAQS: { q: string; aHtml: string }[] = [
  {
    q: "A Vandalia roof was patched after the 2019 tornado. Could mold be growing in the attic insulation?",
    aHtml:
      "Yes, and Vandalia has documented reason to ask. The Memorial Day tornadoes of 27 May 2019 hit Vandalia directly: several schools were damaged, the district ended the school year two days early, and at least 30 buildings were destroyed in the community (WHIO reporting via Weather.com). A patched roof deck can still hide wet insulation, stained sheathing, and slow leaks at repair seams. An attic inspection checks insulation, decking, and ventilation together, so a legacy storm leak is found before it becomes ceiling damage.",
  },
  {
    q: "How can a buyer check whether a Vandalia house was damaged in 2019?",
    aHtml:
      "Start with disclosure documents, then verify with instruments. Ask for repair records, insurance claim history where available, and roof age documentation, and compare them against the known event: 27 May 2019, with Vandalia listed among the impacted areas in a Miami Valley event that caused about $1 billion in damage across roughly 6,000 properties. A pre-purchase mold inspection adds moisture mapping of the attic and walls, which catches the hidden version of storm damage that paperwork misses: wet insulation, wall-cavity moisture, and growth behind repaired drywall.",
  },
  {
    q: "A 1960s ranch basement in Vandalia gets damp every spring. Sump, sealing, or grading first?",
    aHtml:
      "Diagnosis first, in that order of checking: grading and downspout discharge, then sump condition, then foundation sealing. Spring is when snowmelt and saturated ground raise the water table to its annual peak in Ohio, and 70.2% of Vandalia homes predate 1980 (ACS 2020-2024 estimates), so original drainage details are decades old. An inspection maps where moisture enters before money goes into the wrong fix: sealing a wall while gutters dump roof water at the foundation line solves nothing.",
  },
  {
    q: "Homes near Taylorsville MetroPark on the east side of Vandalia: does the dam or storage basin affect basement water?",
    aHtml:
      "That is an address-level question, and this page makes no floodplain claim for specific east-side streets. The facts: Taylorsville Dam is an earthen dry dam across the Great Miami River near Vandalia, built 1918 to 1921, 2,980 feet long and 67 feet high, and Vandalia is not a levee city in the Miami Conservancy District system; the town sits by a dry-dam storage basin rather than behind a town levee. Storage-basin inundation happens upstream of the dam. For a specific home, check current FEMA floodplain maps, then check basement moisture directly, because seepage and grading cause most basement water regardless of the map.",
  },
  {
    q: "A split-level lower level in Vandalia smells musty. Is that crawl space, slab, or basement moisture?",
    aHtml:
      "Split-level and tri-level homes are part of the Vandalia housing mix, alongside ranch, Tudor, and Cape Cod styles, and the lower level of a split-level often sits partly below grade with its own moisture behavior. A musty smell there can come from foundation seepage at the buried wall, condensation on cool surfaces in summer, a crawl space section under part of the home, or a slow plumbing leak. Foundation types vary by street and era, and no town-wide split is claimed here. Moisture readings at the wall base, floor, and any crawl access point separate the causes before remediation is scoped.",
  },
  {
    q: "Ice dams form on a Vandalia Cape Cod every thaw. Is that an attic mold risk?",
    aHtml:
      "Yes. Cape Cod rooflines put finished rooms and knee-wall spaces directly against the roof deck, and Miami Valley freeze-thaw winters drive ice dams and attic condensation worst in older homes. Meltwater backed up behind an ice dam wets sheathing and insulation repeatedly, and knee-wall cavities hide the growth from the living space. Remediation pairs removal and treatment with air sealing, insulation, and ventilation correction, because the next thaw will test the same eave line again.",
  },
  {
    q: "Power was out for days after a Vandalia storm and the house got wet. How fast does mold start?",
    aHtml:
      "Mold can begin growing within 24 to 48 hours of water exposure (EPA guidance), and storm conditions compress that window: roof breaches let rain in, power loss stops sump pumps and dehumidifiers, and closed-up houses hold humidity. The 2019 Memorial Day event knocked out power to more than 50,000 customers regionally, which is the pattern to plan around. Drying and moisture inspection inside the first day or two, once the home is safe to enter, is what keeps storm water from becoming a remediation job.",
  },
  {
    q: "Relocating for an airport or logistics job and buying in Vandalia remotely: what mold testing should be ordered?",
    aHtml:
      "Order a full pre-purchase inspection with moisture mapping, plus air and surface sampling where the inspector finds suspect areas. Vandalia sits at the I-70 and I-75 crossroads with Dayton International Airport at its northern edge and logistics and aviation employers around it, so relocation buying is a normal local pattern. Remote buyers should ask specifically about 2019 storm repair history, attic condition, and basement moisture, and get the written protocol and photos before closing, not after moving in.",
  },
  {
    q: "Black spots in a newer Foxfire or Ashbury Farms bathroom: builder issue or ventilation?",
    aHtml:
      "Usually ventilation and moisture habits, occasionally a hidden leak. Newer subdivisions such as Foxfire and Cassel Grove, and established ones such as Ashbury Farms, Timberwind, and the Falls, all contain bathrooms where a weak or disconnected exhaust fan lets shower moisture feed growth on paint and grout. Spots that return quickly after cleaning, soft drywall, or staining that spreads beyond the shower zone point to water inside the wall instead. Testing identifies the organism where health questions matter; moisture mapping identifies the cause, and the cause is what ends the recurrence.",
  },
  {
    q: "Does living between two rivers make Vandalia homes more humid or mold-prone?",
    aHtml:
      "No sourced humidity differential is claimed for Vandalia, and none should be invented. The geography is real: the town sits north of Dayton between the Great Miami River to the east and the Stillwater River to the west, with Taylorsville MetroPark, 1,300 acres along the Great Miami, on the east edge. The documented mold drivers here are more specific than river air: 70.2% of homes built before 1980, mid-century ranch and split-level basements, spring water-table seepage, ice dams, and 2019 storm roof history. Those are checkable at each address.",
  },
];

export default function VandaliaPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: "Mold Remediation in Vandalia, OH",
            description:
              "Mold remediation in Vandalia, Ohio: mid-century ranch and split-level homes, 2019 storm roof history, attic, basement, crawl space and black mold, with inspections and published market pricing.",
            url: URL,
            areaServed: ["Vandalia", "Dayton", "Ohio"],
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
          { name: "Vandalia" },
        ]}
      />

      <HubHero
        h1="Mold Remediation in Vandalia, OH: Mid-Century Homes at the Crossroads"
        answer="Vandalia is an airport-side town of 15,013 people north of Dayton, between the Great Miami and Stillwater Rivers at I-70 and I-75. About 70.2% of homes predate 1980, and the 2019 Memorial Day tornadoes damaged schools and destroyed buildings here. Certified partner specialists handle attic, basement, crawl space, and black mold, with inspections and published market pricing."
      />

      <section className="trust-strip block" aria-label="Vandalia mold facts">
        <div className="wrap">
          <div className="stat-row">
            <div className="stat reveal">
              <div className="num">15,013</div>
              <div className="lbl">
                residents north of Dayton, between two rivers
              </div>
              <div className="src">Source: Census estimate, 1 July 2024</div>
            </div>
            <div className="stat reveal" data-delay="1">
              <div className="num">70.2%</div>
              <div className="lbl">of Vandalia homes built before 1980</div>
              <div className="src">Source: ACS 2020-2024 estimates</div>
            </div>
            <div className="stat reveal" data-delay="2">
              <div className="num">27 May 2019</div>
              <div className="lbl">
                Memorial Day tornadoes damaged schools and buildings here
              </div>
              <div className="src">Source: WHIO reporting via Weather.com</div>
            </div>
            <div className="stat reveal" data-delay="3">
              <div className="num">24-48 hrs</div>
              <div className="lbl">
                for mold to start growing after water damage
              </div>
              <div className="src">Source: EPA guidance</div>
            </div>
          </div>
        </div>
      </section>

      <TownImageStrip />

      <section className="block" aria-labelledby="crossroads-h">
        <div className="wrap">
          <span className="eyebrow reveal">Vandalia, Ohio</span>
          <h2 id="crossroads-h" className="reveal">
            Crossroads of America: An Airport Town of Ranch and Split-Level Homes
          </h2>
          <p className="lede reveal">
            Vandalia calls itself the Crossroads of America, and the name
            is literal. The National Road, the first federally funded
            highway in the United States, contracted in 1811, crosses
            Dixie Drive here, on the old Dixie Highway route dating to
            1911. The modern version of the same crossroads is I-70 and
            I-75, with Dayton International Airport at the northern edge
            of town. The airport carries a Vandalia mailing address on
            Terminal Drive, sits on a City of Dayton exclave, opened in
            October 1937 as Dayton Municipal Airport, and hosts the Dayton
            Air Show each June, a tradition dating to 1975.
          </p>
          <p className="reveal">
            Housing followed the roads. The older grid off the National
            Road and Dixie Drive filled in through the 1950s and 1960s
            with ranches, split-levels, and modest two-story homes on
            streets such as West Alkaline Springs Road, Bennert Drive,
            Bristol Drive, and Scott Avenue, and the build-out continued
            through the 1970s. Styles across town run to single-family
            ranch, Tudor, Cape Cod, and tri-level. The result is a housing
            stock where 70.2% of homes predate 1980 (ACS 2020-2024
            estimates): original roofs long since replaced at least once,
            mid-century basements, and drainage details reaching the age
            where spring seepage becomes a pattern rather than an event.
          </p>
          <p className="reveal">
            Named neighborhoods give the town its local map. Timberwind
            and the Falls are established subdivisions, joined by
            Northwoods, Fox Run, Olde Farm, Copperfield, and Ashbury
            Farms, with the Stonequarry Road corridor running through the
            mix. Newer construction includes Foxfire and Cassel Grove
            beside the golf course, plus the Landing condos. Cassel Hills
            Golf Course, the Vandalia Recreation Center, Helke Park, and
            the Vandalia Sports Complex anchor the recreation side, and
            local names such as Hairless Hare Brewery, the Jim&apos;s
            Donut Shop, and Airline Dairy Creme mark the commercial
            streets. Schools run through Vandalia-Butler City Schools:
            Helke Early Learning, Demmitt, Smith Intermediate, Morton
            Middle, and Butler High School, home of the Aviators, a
            fitting mascot beside an airport. One boundary note matters
            for addresses: acreage homes outside the city in Butler
            Township, along Brown School and Johnson Station Roads, share
            the 45377 ZIP with the city and the airport, so the ZIP alone
            does not say whether a home sits inside Vandalia.
          </p>
          <p className="reveal">
            Employment explains the relocation traffic. The airport and
            the logistics, industrial, distribution, and aviation
            employers around it draw workers who often buy on a deadline,
            sometimes from out of state. That pattern raises the value of
            pre-purchase mold inspection here: a buyer who cannot walk
            the attic or smell the basement in person needs moisture
            readings, photos, and a written protocol before closing. The
            Amateur Trapshooting Association was headquartered in Vandalia
            until 2005, when airport expansion moved it to Sparta,
            Illinois, another marker of how thoroughly aviation shapes
            this town.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="storm-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Storm Record</span>
          <h2 id="storm-h" className="reveal">
            27 May 2019: The Tornado Night Vandalia Still Inspects For
          </h2>
          <p className="lede reveal">
            The Memorial Day tornado outbreak of 27 May 2019 hit Vandalia
            directly. Several schools were damaged badly enough that the
            district ended the school year two days early. At least 30
            buildings were destroyed in the community, according to WHIO
            reporting carried by Weather.com, and Vandalia was listed
            among the impacted areas, alongside Old North Dayton and
            Harrison Township, in a Miami Valley event that caused about
            $1 billion in damage across roughly 6,000 properties. Resident
            accounts describe windows blown out and rooms filled with
            debris. Power loss across the region topped 50,000 customers.
          </p>
          <p className="reveal">
            Precision matters with storm history. The famous EF4 tornado
            of that night ran from Brookville through Trotwood to
            Riverside, an 18.17-mile path, and that rating belongs to
            that track, not automatically to Vandalia damage. This page
            claims no EF rating for Vandalia. What is documented is
            enough: destroyed buildings, damaged schools, and a housing
            stock of 1950s to 1970s ranches and split-levels whose roofs
            took wind, debris, and rain in a single night, followed by
            days without power for sump pumps and dehumidifiers.
          </p>
          <p className="reveal">
            Mold is the delayed chapter of that story. Roof patches and
            replaced shingles close the visible damage, while wet
            insulation, stained decking, and wall-cavity moisture behind
            repaired drywall can feed growth for seasons. A home repaired
            in 2019 and sold twice since may carry no paperwork about the
            attic at all. That is why Vandalia inspections ask the storm
            question directly: was this house in the damage area, how was
            the roof repaired, and what do moisture readings in the attic
            and walls say today? The answer separates a clean repair from
            a hidden remediation job.
          </p>
          <p className="reveal">
            Water geography frames the rest of the risk. Vandalia sits
            between the Great Miami River to the east and the Stillwater
            River to the west. Taylorsville MetroPark, 1,300 acres of
            Five Rivers parkland along the Great Miami, forms the east
            edge, and Taylorsville Dam crosses the river near town: an
            earthen dry dam built from February 1918 to November 1921,
            2,980 feet long and 67 feet high, draining 1,100 square
            miles. The village of Tadmor once stood where the Miami-Erie
            Canal, the National Road, the Dayton-Michigan Railroad, and
            the river met; successive floods stifled its growth, and it
            was finally abandoned when the dam was constructed, leaving
            canal remnants at the north end of the MetroPark. Vandalia
            itself is not a levee city in the Miami Conservancy District
            system. The town sits by a dry-dam storage basin, and its
            everyday basement water comes from spring water tables,
            grading, and aging drainage in mid-century subdivisions, not
            from a riverfront address.
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="services-h">
        <div className="wrap">
          <span className="eyebrow reveal">Services in Vandalia</span>
          <h2 id="services-h" className="reveal">
            Every Mold Service, Shaped by Vandalia Housing
          </h2>
          <p className="lede reveal">
            MoldMelt connects Vandalia homeowners with certified partner
            specialists. The protocol is documented on every job:
            containment, removal, treatment, a fix for the moisture
            source, and verification. What changes by address is the
            water story: a 1960s ranch basement, a Cape Cod knee wall, a
            split-level lower level, or an attic repaired after 2019.
          </p>

          <h3 className="reveal" style={{ marginTop: 32 }}>
            Attic Mold After Storm Repairs and Ice Dams in Vandalia
          </h3>
          <p className="reveal">
            The Vandalia attic carries two histories at once. The first
            is 2019: patched decks, replaced shingles, and insulation
            that got wet the night roofs opened, then sat under a closed
            roof through humid summers. The second is annual: Miami
            Valley freeze-thaw winters drive ice dams and condensation in
            older ranch, split-level, and Cape Cod roofs, worst where
            insulation is thin and bathroom fans vent into the attic.
            Partner specialists remove attic growth with HEPA-filtered
            equipment, treat affected sheathing, replace compromised
            insulation where needed, and correct air sealing and
            ventilation so the next thaw or storm season does not restart
            the cycle.{" "}
            <Link className="more" href="/ohio/dayton/attic-mold-removal/">
              Attic mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/attic-mold-removal/">
              Attic mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Basement Mold in 1960s and 1970s Vandalia Ranch Homes
          </h3>
          <p className="reveal">
            Heavy-rain basement water in 1960s and 1970s stock is the
            recurring Vandalia pattern. Basements are common in the
            mid-century subdivisions, attached garages and fenced yards
            came with the era, and original drainage, sump, and grading
            details have now had five or six decades of Ohio springs.
            Snowmelt and saturated ground raise the water table each
            spring, and finished lower levels hide seepage behind drywall
            until odor or staining announces it. Basement remediation
            here starts with entry points: grading, downspout discharge,
            sump condition, and foundation joints, then containment,
            removal, treatment, and a moisture fix matched to the source.
            East-side homes near Taylorsville MetroPark get the same
            address-level check, with floodplain questions answered from
            current maps rather than assumption.{" "}
            <Link className="more" href="/ohio/dayton/basement-mold-removal/">
              Basement mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/basement-mold-removal/">
              Basement mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Black Mold in Post-Storm Wall Cavities and Damp Basements
          </h3>
          <p className="reveal">
            Dark growth in Vandalia homes traces two main paths:
            post-storm moisture sealed inside wall cavities during 2019
            repairs, and chronically damp mid-century basements where
            drywall and stored belongings stay wet through spring seepage
            season. Stachybotrys chartarum, the species behind most black
            mold concern, thrives on chronically wet cellulose materials
            in exactly those settings. Partner specialists work under
            containment with negative-air pressure, remove affected
            material rather than sealing it under paint, and verify
            clearance before rooms return to use. Heavy visible growth in
            a bedroom or living area is a reason to keep children and
            anyone with breathing trouble out of the room until
            assessment, and to test where species identification matters
            for health or a transaction.{" "}
            <Link className="more" href="/ohio/dayton/black-mold-removal/">
              Black mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/black-mold-removal/">
              Black mold guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Crawl Space Mold Under Older-Grid Vandalia Homes and Additions
          </h3>
          <p className="reveal">
            Ranch additions and older-grid homes off the National Road and
            Dixie Drive are the crawl space candidates in Vandalia, along
            with split-level sections that sit partly below grade. Summer
            humidity meeting cool soil and ductwork produces condensation
            for months, and musty air rising into living space is the
            signal homeowners notice first. Foundation types vary by
            street and era here, and no town-wide split is claimed on
            this page; the inspection confirms what each house sits on.
            Where a crawl space is the source, partner specialists
            remediate the growth, then control moisture with
            encapsulation, drainage correction, and dehumidification,
            because a damp crawl space regrows whatever was cleaned.{" "}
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
            Mold Inspection and Testing for 2019 Damage History and Relocation Buyers
          </h3>
          <p className="reveal">
            Two Vandalia questions drive inspection demand. The first is
            historical: was this house damaged on 27 May 2019, and how
            was the roof repaired? The second is practical: an airport or
            logistics relocation buyer purchasing from out of state needs
            eyes on the attic and basement before closing. A certified
            inspection answers both with moisture mapping, attic and
            wall checks, and air or surface sampling where warranted,
            ending in a written remediation protocol and an exact quote
            if growth is found. Basement moisture in a 1970s Timberwind
            or Falls home and bathroom ventilation in a newer Foxfire
            home get checked with the same instruments and different
            expectations. If no mold is found, the report says so
            plainly.{" "}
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

      <section className="block alt" aria-labelledby="emergency-h">
        <div className="wrap">
          <span className="eyebrow reveal">When Water Arrives</span>
          <h2 id="emergency-h" className="reveal">
            Emergency Mold Help After Heavy Rain and Storm Damage in Vandalia
          </h2>
          <p className="lede reveal">
            Emergency mold work in Vandalia follows the town pattern:
            heavy rain pushing water into 1960s and 1970s ranch
            basements, severe storms breaching roofs the way the 2019
            tornadoes did, power loss stopping sump pumps mid-storm, and
            burst pipes in homes left vacant between relocation moves.
            Each version starts the same clock. Mold can begin growing
            within 24 to 48 hours of water exposure (EPA guidance), and
            finished basement walls, attic insulation, and stored
            belongings hold that moisture against building materials
            while the clock runs.
          </p>
          <p className="reveal">
            The first moves are practical. Stop plumbing water at the
            shutoff. Keep people out of rooms with heavy visible growth
            or storm debris. Photograph damage for insurance records,
            move dry belongings off wet floors, and avoid running
            household fans across visible mold, which spreads spores
            through the house. Then call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to book an inspection through the partner network, so drying,
            containment, and removal are scoped from moisture readings.
            Materials decide the bill: drywall and insulation dried
            inside the first day or two often survive, while the same
            materials left wet through a power outage usually come out.
            Storm-repair documentation from the inspection also supports
            insurance records, which matters in a town with 2019 in its
            claims history.
          </p>
          <p className="reveal">
            <Link className="more" href="/ohio/dayton/emergency-mold-removal/">
              Emergency mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/emergency-mold-removal/">
              Emergency mold guide <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="cost-h">
        <div className="wrap">
          <span className="eyebrow reveal">Published Market Pricing</span>
          <h2 id="cost-h" className="reveal">
            What Mold Remediation Costs in a Mid-Century Airport Town
          </h2>
          <p className="lede reveal">
            Figures below are published market ranges, labeled as market
            data rather than a quote for any specific Vandalia home. The
            market consensus across national pricing sources is $10 to
            $25 per square foot for professional remediation, with the
            average job landing around $2,254 to $2,368. An inspection
            produces the exact written price once affected area, location,
            and moisture source are measured.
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
                  <td>$10-$25 / sq ft</td>
                  <td>Market consensus range; the unit most quotes are built on</td>
                </tr>
                <tr>
                  <td>Average whole job</td>
                  <td>About $2,254-$2,368</td>
                  <td>National average across job sizes (HomeAdvisor-cited data)</td>
                </tr>
                <tr>
                  <td>Attic jobs</td>
                  <td>$1,000-$4,000</td>
                  <td>Removal, treatment, and ventilation or air-sealing fixes</td>
                </tr>
                <tr>
                  <td>Crawl space jobs</td>
                  <td>$1,500-$4,000</td>
                  <td>Remediation plus encapsulation and moisture control</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            Vandalia cost factors follow housing era and storm history. A
            1970s home in Timberwind or the Falls prices on basement
            finish area, seepage correction, and whether mid-century
            materials need testing before disturbance, a flag for the
            inspector rather than an assumption about any specific house.
            A newer Cassel Grove or Foxfire home prices on bathroom
            ventilation correction, HVAC cleaning where growth reached
            ductwork, and the size of any hidden leak. Homes with 2019
            repair history add documentation value to the scope:
            moisture records and photos that support insurance files and
            future disclosure. In every era, the moisture fix belongs in
            the honest price, because remediation that ignores spring
            seepage, ice dams, or a patched roof seam prices the same job
            twice.
          </p>
          <p className="reveal">
            <Link className="more" href="/ohio/dayton/mold-removal-cost/">
              Mold removal cost in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/mold-removal-cost/">
              Mold removal cost guide <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/tools/mold-cost-calculator/">
              Mold cost calculator <Icon name="arrow" />
            </Link>
          </p>
          <p className="disclaimer reveal">
            Ranges: published national market data. Vandalia pricing is
            confirmed at inspection, in a written quote, before work
            begins.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="checklist-h">
        <div className="wrap">
          <span className="eyebrow reveal">Start at Home</span>
          <h2 id="checklist-h" className="reveal">
            The Mold Self-Inspection Checklist for Vandalia Homes
          </h2>
          <p className="lede reveal">
            Before booking anything, walk the house with the{" "}
            <Link href="/checklist/">
              <strong>Mold Self-Inspection Checklist</strong>
            </Link>
            . It turns the Vandalia risk map into a room-by-room routine:
            attic sheathing and insulation after storm season, basement
            walls at floor level after heavy rain, sump pit condition,
            Cape Cod knee walls after a thaw, bathroom ventilation, and
            the crawl space hatch on a humid summer day. Notes and photos
            from that walk make any later inspection faster and any quote
            more accurate, and they give relocation buyers a shared
            record to review from out of state.
          </p>
          <p className="reveal">
            Supporting tools and guides cover the next questions. The{" "}
            <Link href="/tools/mold-cost-calculator/">mold cost calculator</Link>{" "}
            estimates a job from area and location before an inspection.
            The{" "}
            <Link href="/tools/moisture-detective/">moisture detective</Link>{" "}
            tool traces a musty lower-level smell back to likely water
            sources, and the{" "}
            <Link href="/tools/insurance-checker/">insurance checker</Link>{" "}
            helps organize storm-damage documentation. The{" "}
            <Link href="/guides/buying-home/">buying a home guide</Link>{" "}
            covers inspection and testing questions for a purchase,
            including storm repair history, while the{" "}
            <Link href="/guides/selling-home/">selling a home guide</Link>{" "}
            covers disclosure and pre-listing moisture checks for sellers
            in established subdivisions.
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="neighbors-h">
        <div className="wrap">
          <span className="eyebrow reveal">Around Vandalia</span>
          <h2 id="neighbors-h" className="reveal">
            Neighboring North Dayton Towns and the Union Connection
          </h2>
          <p className="lede reveal">
            Vandalia shares the north Dayton housing market and storm
            history with its neighbors.{" "}
            <Link href="/ohio/dayton/huber-heights/">Huber Heights</Link>{" "}
            sits southeast with its own mid-century subdivisions, and
            homes in nearby Union are covered in the{" "}
            <Link href="/ohio/dayton/huber-heights/#union">
              Union section of the Huber Heights page
            </Link>
            . <Link href="/ohio/dayton/tipp-city/">Tipp City</Link>{" "}
            continues the Great Miami corridor north, a levee town in the
            Miami Conservancy District system.{" "}
            <Link href="/ohio/dayton/englewood/">Englewood</Link> lies
            southwest near the Stillwater River and another of the five
            dry dams. Comparing the town pages shows how housing era,
            river position, and storm record change the inspection from
            one suburb to the next.
          </p>
          <p className="reveal">
            The wider Dayton picture, including every service and town in
            the partner network, lives on the{" "}
            <Link href="/ohio/dayton/">Dayton mold remediation hub</Link>.
          </p>
        </div>
      </section>

      <section className="block alt" aria-labelledby="partner-h">
        <div className="wrap">
          <span className="eyebrow reveal">How Booking Works</span>
          <h2 id="partner-h" className="reveal">
            Partner Specialists Serving Vandalia Homes
          </h2>
          <p className="lede reveal">
            Disclosure, in plain terms: {siteConfig.brandName} is a
            referral and information service, not the remediation company
            that enters the home. {siteConfig.brandName} connects
            Vandalia homeowners with certified local partner specialists
            who perform inspections and remediation under a documented
            protocol: published price ranges, photo-documented work, and
            every remediation paired with a fix for the moisture cause.
            The partner specialist provides the written quote for the
            specific home, and the homeowner decides with that quote in
            hand.
          </p>
          <p className="reveal">
            To book an inspection in Vandalia, call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            or use the booking link below. Bring the checklist notes, any
            2019 repair records, and photos of attic staining or basement
            water entry: that local detail is what turns a generic visit
            into a Vandalia-specific scope.
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="faq-h">
        <div className="wrap">
          <span className="eyebrow reveal">Vandalia Questions</span>
          <h2 id="faq-h" className="reveal">
            Vandalia Mold Questions, Answered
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
        title="Mold Inspection in Vandalia"
        sub="Partner specialists can map the moisture, scope the job, and provide a written quote for the home."
      />
    </>
  );
}
