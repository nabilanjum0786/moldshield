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
 * LEBANON TOWN PAGE, /ohio/dayton/lebanon/
 * Bespoke town page built 2026-12-25 from
 * dayton-hyperlocal-2026-12-25/packs/lebanon-pack.md and the missing
 * towns map, including named fold-in sections for South Lebanon,
 * Waynesville, and Morrow from that map. A static route here takes
 * precedence over the generic app/[state]/[city]/[page] template.
 *
 * Every local fact below comes from that pack and map. Anything
 * flagged TO CONFIRM is deliberately absent: no foundation-type
 * split or statistic, no modern FEMA floodplain edges or street
 * list, no Golden Lamb presidents count, no Glendower date, no
 * current employer list, no development phase claims, no Lebanon
 * tornado claim, no measured creek-valley humidity claim, and no
 * conservancy-jurisdiction wording. Housing vintage figures are
 * the map figures (ACS 2020-2024 via the map). Cost figures are
 * published market ranges, labeled as such. No invented review,
 * rating, address, price, customer, or job story.
 */

export const revalidate = 3600;

const URL = `${siteConfig.siteUrl}/ohio/dayton/lebanon/`;

export const metadata: Metadata = {
  // `absolute` bypasses the layout title template so the rendered
  // title carries a single brand mention.
  title: {
    absolute: "Mold Remediation in Lebanon, OH | MoldMelt",
  },
  description:
    "Mold help in Lebanon, OH: a Warren County seat founded in 1802 on Turtle Creek. Historic-core attics, basements and crawl spaces explained.",
  alternates: { canonical: URL },
};

const FAQS: { q: string; aHtml: string }[] = [
  {
    q: "An 1890s East End house smells musty in the basement. Mold, or just old-house smell?",
    aHtml:
      "The distinction is moisture. East End holds modest Federal-to-Victorian houses east of downtown Lebanon, and foundations from that era predate modern waterproofing, so some earthy odor after rain is common. Mold announces itself differently: odor that strengthens rather than fades between rains, visible growth on joists, stored cardboard, or the bottom of drywall, and moisture readings that stay high on the wall itself. An inspection with moisture mapping separates the two in one visit and ends with a written scope, so a homeowner is not paying to remediate a smell or ignoring growth behind a century of paint.",
  },
  {
    q: "Does the Architectural Review Overlay block attic ventilation or siding changes after mold work in Floraville?",
    aHtml:
      "It can shape them. Lebanon adopted an Architectural Review Overlay in 1996, with Historic Preservation Standards under which exterior changes in historic areas can require a Certificate of Appropriateness. Floraville, separated from the rest of town by Turtle Creek and a rise in topography, is one of four National Register historic districts listed in 1984. Interior remediation, containment, and removal are one conversation; new exterior vents, siding replacement, or roof changes visible from the street are another, and the certificate question belongs in the project plan before materials are ordered, not after a contractor is on the roof.",
  },
  {
    q: "A house sits near Turtle Creek on the south side. How often does the creek get into basements?",
    aHtml:
      "No street-level flood frequency is claimed on this page, because modern floodplain edges along Turtle Creek were not verified in the research behind it. The documented history is real, though: Lebanon's greatest flood came on July 10, 1882, when two violent rainstorms sent Turtle Creek very high, and May 1908 brought a flood described at the time as the worst in twenty-five years in the Turtle Creek valley. For a specific south-side address, the official flood maps for that parcel and the basement's own evidence, mineral deposits, tide lines, sump history, say more than any town-level claim.",
  },
  {
    q: "Lebanon was spared in the 1937 flood while South Lebanon flooded. Does a Lebanon home still need a sump pump?",
    aHtml:
      "Yes, and the 1937 story is exactly why the question misleads. In January 1937 the Little Miami River forced more than 50 families out of South Lebanon, left several hundred people homeless in Morrow, and isolated Waynesville, while Lebanon was practically unaffected and became the relief hub. That was a river flood in neighboring towns, not proof that a Lebanon basement stays dry. Turtle Creek lowlands, spring water-table rise, grading, and plumbing leaks wet Lebanon basements without any river involved. A working sump, checked before spring rains, is cheap insurance against the ordinary water, which is the water that actually feeds most mold.",
  },
  {
    q: "Ice forms at the roof edge every thaw and a ceiling stain appeared. Is attic mold likely?",
    aHtml:
      "That sequence is the classic Miami Valley ice dam pattern, and Lebanon's oldest housing is built for it: steep-roof Federal, Victorian, and Queen Anne homes in the East End, Floraville, and North Broadway districts, with pre-modern insulation and air sealing letting house heat melt snow at the roof deck. Meltwater backs up behind ice at the eaves, wets the deck and attic insulation, and repeats through every freeze and thaw cycle. A ceiling stain near an exterior wall plus ice at that eave is a strong reason for an attic check, because growth on damp decking establishes quietly above the stain.",
  },
  {
    q: "Buying in Shaker Run versus buying a downtown historic home: what mold checks differ?",
    aHtml:
      "The houses fail differently. A newer Shaker Run or Parkside home asks about construction details: flashing, plumbing joints, finished-basement leaks hidden behind drywall, and warranty paperwork. A Floraville, East End, or North Broadway historic home asks about age: roof decks a century old, foundations that predate waterproofing, plaster-era wall cavities, and preservation rules on exterior repairs. Lebanon's median build year is 1986, so both purchases are common in the same town. A pre-purchase inspection scoped to the era of the house, rather than a generic checklist, is what turns either purchase into a known quantity.",
  },
  {
    q: "A postwar ranch crawl space smells damp every summer. Encapsulate or ventilate?",
    aHtml:
      "In the Miami Valley climate, a vented crawl space pulls humid summer air across cool joists and ductwork, which can condense and keep the space damp through the season. Lebanon's postwar ring of ranch and colonial homes outside the historic core is where crawl spaces most often enter the conversation, though no town-level foundation count exists and none is claimed here. Encapsulation with ground-moisture control and dehumidification is the usual correction once growth is removed, because ventilation alone rarely dries a crawl space that starts the summer wet.",
  },
  {
    q: "Black growth sits behind plaster in a North Broadway duplex. Clean it or remove the plaster?",
    aHtml:
      "North Broadway holds largely mid-19th-century brick houses alongside smaller homes and duplexes, and plaster-era wall cavities can hide long-running leaks from plumbing or roof failures. Porous material that has stayed wet and grown mold, including plaster, lath, and insulation, generally comes out under containment rather than being cleaned in place, because growth roots into the material. How much comes out is a scope question an inspection answers with moisture readings, so a duplex owner opens the affected section rather than a whole wall on a guess.",
  },
  {
    q: "How much does mold removal cost in Lebanon, and does a historic district change the price?",
    aHtml:
      "Published market ranges put professional remediation at $10 to $25 per square foot, with metro sources also quoting $500 to $10,000 or more by job type and location. Those are market ranges, not a price for a specific Lebanon home. A historic-district job can scope larger than a newer Parkside or Shaker Run job for documented reasons: plaster and old-growth materials, preservation review on exterior work, and cavities that have hidden a leak longer. The inspection produces the exact written price once area, location, and moisture source are known.",
  },
  {
    q: "Should a buyer test before purchasing an 1800s home near Broadway?",
    aHtml:
      "Testing earns its place when the evidence is odor without visible growth, when a transaction needs documentation, or when a lender or insurer asks for it. Near Broadway, in a housing core platted in 1802, the inspection should cover the attic deck and eaves, basement walls and sump condition, plumbing runs through plaster cavities, and any finished spaces that could hide a leak. Visible growth means remediation is the step; uncertainty in a 200-year-old wall assembly means moisture mapping and sampling first, with a written protocol at the end.",
  },
];

export default function LebanonPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            serviceName: "Mold Removal in Lebanon, OH",
            description:
              "Mold remediation in Lebanon, Ohio: attic, basement, crawl space and black mold in an 1802 county-seat core on Turtle Creek, with inspections and published market pricing.",
            url: URL,
            areaServed: [
              "Lebanon",
              "South Lebanon",
              "Waynesville",
              "Morrow",
              "Dayton",
              "Ohio",
            ],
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
          { name: "Lebanon" },
        ]}
      />

      <HubHero
        h1="Mold Remediation in Lebanon, OH: An 1802 Core on Turtle Creek"
        answer="Lebanon is the Warren County seat, platted in September 1802 on Turtle Creek, with 45.7% of homes built before 1980 and a median build year of 1986. Four National Register historic districts hold the oldest housing, newer subdivisions ring the edge, and the town was famously spared the 1937 Little Miami flood that hit its neighbors. Mold here is an age-and-creek story. MoldMelt connects homeowners with certified local mold specialists serving the Dayton, Ohio area."
      />

      {/* Lebanon by the numbers */}
      <section className="trust-strip block" aria-label="Lebanon mold facts">
        <div className="wrap">
          <div className="stat-row">
            <div className="stat reveal">
              <div className="num">21,995</div>
              <div className="lbl">residents, 2024 estimate</div>
              <div className="src">Source: Census Bureau estimate</div>
            </div>
            <div className="stat reveal" data-delay="1">
              <div className="num">45.7%</div>
              <div className="lbl">of Lebanon homes built before 1980</div>
              <div className="src">Source: ACS 2020-2024 housing data</div>
            </div>
            <div className="stat reveal" data-delay="2">
              <div className="num">1986</div>
              <div className="lbl">median construction year of a Lebanon home</div>
              <div className="src">Source: ACS 2020-2024 housing data</div>
            </div>
            <div className="stat reveal" data-delay="3">
              <div className="num">1802</div>
              <div className="lbl">
                the year Lebanon was platted, county seat from 1805
              </div>
              <div className="src">Source: National Register records</div>
            </div>
          </div>
        </div>
      </section>

      <TownImageStrip />

      {/* 1, The spared town with the old core */}
      <section className="block" aria-labelledby="story-h">
        <div className="wrap">
          <span className="eyebrow reveal">Lebanon, Ohio</span>
          <h2 id="story-h" className="reveal">
            The Town the River Spared, With the Oldest Core in the County
          </h2>
          <p className="lede reveal">
            Lebanon began on the creek. Ichabod Corwin built on the
            north branch of Turtle Creek in March 1796, the town was
            platted in September 1802 as a 100-lot grid bounded by
            Silver Street, South Street, the alley between Cherry and
            Blast, and Water Street, with public squares at Main and
            Broadway, and it became the Warren County seat in 1805.
            The Golden Lamb, established in 1803 at Main and Broadway
            and described as Ohio&apos;s oldest continuously operating
            inn, still anchors that original plat. Warren County as a
            whole is young, at 31.3% of homes built before 1980.
            Lebanon, at 45.7% with a median build year of 1986, holds
            a genuinely old core inside a younger county.
          </p>
          <p className="reveal">
            Four National Register historic districts, all listed on
            October 10, 1984, carry that core: Lebanon Commercial,
            East End, Floraville, and North Broadway. The documented
            styles read like an architecture survey, Federal, Greek
            Revival, Italianate, Gothic Revival, Second Empire, Queen
            Anne, Colonial Revival, and Bungalow and Craftsman, plus
            modest working-class houses and duplexes on small platted
            lots. Floraville sits apart from the rest of town,
            separated by Turtle Creek and a rise in topography, with
            gracious homes on spacious lots around Keever, Cincinnati,
            East, and Orchard. East End holds modest Federal-to-
            Victorian houses east of downtown. North Broadway is
            largely mid-19th-century brick with smaller homes and
            duplexes. Pleasant Square mixes historic housing with
            small commercial and institutional buildings, Avalon
            Heights holds older homes on narrow lots along Burt and
            Holland, and the Otto Hoffman area around Suncrest and
            Meadow holds smaller-lot houses.
          </p>
          <p className="reveal">
            Around that core sits a postwar ring of ranch and colonial
            subdivisions, and beyond that, newer edge growth: Parkside
            at Lebanon on State Route 63, the largest planned
            development, with detached homes, apartments, townhomes,
            senior housing, and a 60-acre park; Tollhouse Farms,
            Grey&apos;s Run, Summerlin Farms, Cedar Woods, Legacy
            Landing Townhomes on Mechanic Street, The Acres with 40
            estate lots, Shaker Run off Greentree Road with lakes,
            pools, and Armco Park Lake access, Heritage Hill, Hidden
            Springs, and Avery Estates. Union Village, a Craftsman
            development off State Route 741, sits in Turtlecreek
            Township with Lebanon schools. One town, three housing
            centuries, and a mold inspection that has to ask which
            Lebanon a given address belongs to before it asks anything
            else.
          </p>
        </div>
      </section>

      {/* 2, Turtle Creek and the floods that were and were not */}
      <section className="block alt" aria-labelledby="creek-h">
        <div className="wrap">
          <span className="eyebrow reveal">The Water Through Town</span>
          <h2 id="creek-h" className="reveal">
            Turtle Creek: 1882, 1908, and the Flood Lebanon Watched From Dry Ground
          </h2>
          <p className="lede reveal">
            Turtle Creek is a 13.7-mile tributary of the Little Miami
            River, flowing westward through Lebanon with forks roughly
            following Wilmington and Oregonia Roads, named for Chief
            Little Turtle and giving Turtlecreek Township its name. It
            is the only watercourse through the city, running through
            the south side, and the National Register nomination
            places Lebanon in the Turtle Creek Valley. The creek has
            a documented temper. On July 10, 1882, two violent
            rainstorms sent Turtle Creek very high in what stands as
            Lebanon&apos;s greatest flood, with estimated losses of
            $10,000 to $15,000 at the time. In May 1908 a flood
            described as the worst in twenty-five years swept the
            Turtle Creek valley. Earlier still, the Warren County
            Canal, fed by Turtle Creek through a 40-acre reservoir
            behind an earth dam near Lebanon, was wrecked by flooding
            in 1848.
          </p>
          <p className="reveal">
            The famous flood is the one Lebanon did not have. In
            January 1937 the Little Miami River forced more than 50
            families out of South Lebanon, left several hundred people
            homeless in Morrow, and isolated Waynesville, while
            Lebanon was practically unaffected, its municipal power
            and water intact, and the town became the relief hub for
            the Red Cross and the Legion. A generation earlier, during
            the Great Dayton Flood of 1913, the rail lines through
            Lebanon, built on highlands between river valleys, were
            the only access into Dayton. Lebanon&apos;s identity is
            the spared town on the high ground between valleys, and
            that identity is earned. It is also incomplete as a mold
            story, because basements do not need a river to get wet.
          </p>
          <p className="reveal">
            The ordinary water does the ordinary damage: Turtle Creek
            south-side lowlands after sustained rain, spring
            water-table rise against foundations that predate modern
            waterproofing in the 1802 plat area, grading settled
            toward century-old walls, and plumbing leaks inside
            plaster cavities. No modern floodplain boundary or street
            list is claimed on this page, because the research behind
            it did not verify one. Address-level flood questions
            belong on the official flood maps for that parcel. The
            basement&apos;s own evidence, mineral deposits, damp
            corners, sump history, tells the rest.
          </p>
        </div>
      </section>

      {/* 3, Preservation rules meet remediation */}
      <section className="block" aria-labelledby="historic-h">
        <div className="wrap">
          <span className="eyebrow reveal">Old Houses, Real Rules</span>
          <h2 id="historic-h" className="reveal">
            Ice Dams, Plaster Cavities, and a Certificate of Appropriateness
          </h2>
          <p className="lede reveal">
            Lebanon&apos;s historic districts concentrate the exact
            conditions attic mold likes. Steep-roof Federal, Victorian,
            and Queen Anne homes in the East End, Floraville, and North
            Broadway carry roof decks a century old or more, with
            pre-modern insulation and air sealing that let house heat
            escape into the attic. Miami Valley freeze and thaw cycles
            then build ice dams at the eaves, meltwater backs up under
            shingles, and the deck and insulation get wet again and
            again through one winter. As guidance rather than
            statistic, that combination gives the historic core the
            highest ice-dam and attic-condensation exposure in this
            part of Warren County.
          </p>
          <p className="reveal">
            Repairs in the districts carry a second layer. Lebanon
            adopted an Architectural Review Overlay in 1996, updated
            through Historic Preservation Standards, under which
            exterior changes in historic areas can require a
            Certificate of Appropriateness. Mold work that stays
            inside, containment, removal, treatment, drying, is one
            conversation. Work that touches siding, roofing, or
            exterior venting on a Floraville or North Broadway home is
            another, and the certificate question belongs in the scope
            before materials are ordered. A specialist who knows
            Lebanon plans the moisture correction, ventilation, air
            sealing, flashing, drainage, inside those rules instead of
            discovering them mid-job.
          </p>
          <p className="reveal">
            The landmarks explain why the rules exist. The Warren
            County Courthouse dates to 1885, rebuilt after fire
            destroyed its predecessor in 1874. The Warren County
            Historical Society and Harmon Museum, the Lebanon Mason
            Monroe Railroad tourist trains, the Warren County Fair,
            and the Horse Drawn Carriage Parade all trade on a town
            that kept its 19th-century fabric. Lebanon City Schools,
            from Bowman Primary and Donovan Elementary through Berry
            Intermediate, Lebanon Junior High, and Lebanon High School,
            plus the Warren County Career Center, serve the newer
            subdivisions growing around that fabric. Protecting the
            old core and drying it out are the same project.
          </p>
        </div>
      </section>

      {/* 4, Services, localized */}
      <section className="block alt" aria-labelledby="services-h">
        <div className="wrap">
          <span className="eyebrow reveal">Services in Lebanon</span>
          <h2 id="services-h" className="reveal">
            Every Mold Service, Shaped by Which Lebanon a Home Sits In
          </h2>
          <p className="lede reveal">
            MoldMelt connects homeowners with certified local mold
            specialists serving the Dayton, Ohio area. The protocol is
            consistent: containment, removal, treatment, moisture
            correction, and verification. In Lebanon the variable is
            the era of the house, 1802 plat, postwar ring, or new
            subdivision, and each service below is framed around that
            variable.
          </p>

          <h3 className="reveal" style={{ marginTop: 32 }}>
            Attic Growth in Steep-Roof Historic Homes and Ice-Dam Winters
          </h3>
          <p className="reveal">
            Attic work in the East End, Floraville, and North Broadway
            starts with the roof deck: a century of shingles, flashing
            at chimneys and valleys, and ice dams fed by heat escaping
            through thin, pre-modern insulation. Growth comes off the
            deck and framing with HEPA-filtered equipment, surfaces
            are treated, and the correction, air sealing, insulation,
            ventilation, is planned inside the Architectural Review
            Overlay where exterior vent or roof changes need a
            Certificate of Appropriateness. In Parkside, Shaker Run,
            and other newer builds the same service reads differently:
            construction flashing details and bathroom fans venting
            into the attic are the usual suspects.{" "}
            <Link className="more" href="/ohio/dayton/attic-mold-removal/">
              Attic mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/attic-mold-removal/">
              Attic mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Basements in the 1802 Plat, the Creek Lowlands, and New Poured Walls
          </h3>
          <p className="reveal">
            The oldest Lebanon basements sit under the original plat,
            with foundations that predate modern waterproofing, while
            south-side homes near Turtle Creek meet the lowland water
            table after sustained rain, and newer Parkside and Shaker
            Run basements bring poured walls and finished drywall that
            hides the first leak. No town-level foundation count
            exists, so no split is claimed here. The work pairs
            removal and treatment with the water correction each era
            needs: grading and downspout discharge, sump and drainage
            condition, mortar and wall repair, and honest advice on
            what finishing a century-old basement wall will and will
            not survive.{" "}
            <Link className="more" href="/ohio/dayton/basement-mold-removal/">
              Basement mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/basement-mold-removal/">
              Basement mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Black Growth Behind Plaster in Duplexes and Small-Lot Houses
          </h3>
          <p className="reveal">
            Stachybotrys chartarum, the mold behind the black mold
            label, favors material that stays wet: drywall paper,
            plaster, lath, and insulation soaked by a slow leak.
            Lebanon supplies that condition in its modest working-class
            houses and duplexes on small platted lots, in the East End
            and Avalon Heights, where a plumbing or roof leak can run
            inside a plaster cavity for seasons before a stain shows.
            Work on suspected black mold runs under containment with
            negative-air pressure, removes affected porous material
            rather than coating it, and verifies the space before it
            returns to use. Visible black growth in a sleeping room is
            a reason to close that room off until it has been
            assessed.{" "}
            <Link className="more" href="/ohio/dayton/black-mold-removal/">
              Black mold removal in Dayton <Icon name="arrow" />
            </Link>{" "}
            <Link className="more" href="/services/black-mold-removal/">
              Black mold removal guide <Icon name="arrow" />
            </Link>
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Crawl Spaces Under the Postwar Ranch Ring
          </h3>
          <p className="reveal">
            Lebanon&apos;s postwar subdivisions of ranch and colonial
            homes outside the historic core are where crawl spaces
            most often enter the conversation, along with later
            additions across town. Regional evidence says crawl spaces
            are common in Miami Valley ranch homes; a Lebanon-specific
            split was not verified and is not claimed. The mechanism
            is plain either way: humid summer air pulled through vents
            condenses on cool joists and ductwork, ground moisture
            rises into the floor system, and odor reaches the rooms
            above. Remediation removes growth, then corrects the
            moisture with encapsulation, ground-moisture control, and
            dehumidification, because a crawl space left damp regrows
            what was cleaned.{" "}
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
            Inspection and Testing When Buying Historic or Buying New
          </h3>
          <p className="reveal">
            Lebanon buyers choose between centuries, and the checks
            differ. A Floraville or East End purchase asks about roof
            decks, foundation walls, plaster cavities, and preservation
            rules. A Union Village, Shaker Run, or Parkside purchase
            asks about construction details, finished-basement leaks,
            and warranty paperwork. A certified inspection maps
            moisture, samples air and surfaces where warranted, and
            ends with a written remediation protocol scoped to the era
            of the house. Visible growth means remediation; odor
            without a source, a transaction, or a lender question means
            test first. One confusion an inspection also settles:
            Lebanon and South Lebanon are different towns with
            different flood histories, and the address on the contract
            decides which story applies.{" "}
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
            Turtle Creek Flash Rises and Heavy-Rain Basement Water
          </h2>
          <p className="lede reveal">
            Emergency mold work in Lebanon starts with the water this
            town actually gets: a fast Turtle Creek rise after violent
            rain, in the pattern of July 1882 and May 1908, heavy-rain
            basement water on the south-side lowlands, and burst pipes
            in vacant or second homes in the historic core. Mold can
            begin growing on wet building materials within days, so
            the sequence matters: stop the water, dry what can be
            dried, and get wet plaster, drywall, insulation, and
            flooring assessed before growth establishes inside
            assemblies that look dry from the room.
          </p>
          <p className="reveal">
            Historic fabric raises the stakes on that sequence. Plaster
            and old-growth framing that dry correctly can stay;
            material sealed behind new finishes while still damp
            cannot be unsealed cheaply. Photograph the damage before
            cleanup, keep wet material from being closed in, and call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to reach a certified local mold specialist serving the
            Dayton, Ohio area. A written scope from the first visit
            serves the insurance conversation, the preservation review
            where exterior work is involved, and the repair itself.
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
            What Mold Work Costs, Framed for Lebanon Homes
          </h2>
          <p className="lede reveal">
            The figures below are published market ranges, not a price
            list for a specific Lebanon address. National pricing
            sources put professional remediation at $10 to $25 per
            square foot, and metro sources quote $500 to $10,000 or
            more by job type and location. An inspection produces the
            exact written price for a given home once the affected
            area, the location, and the moisture source are known.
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
                    attic patch at the low end, a multi-room historic
                    job at the high end
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="reveal" style={{ marginTop: 18 }}>
            Lebanon specifics move a job within those ranges. A
            historic-district scope can run larger than a newer Parkside
            or Shaker Run scope because plaster and old-growth materials
            come out and go back differently, preservation review can
            shape exterior corrections, and cavities hide leaks longer
            before anyone scopes them. A finished basement in a newer
            build scopes on drywall and flooring area instead. The{" "}
            <Link href="/tools/mold-cost-calculator/">
              mold cost calculator
            </Link>{" "}
            turns area and location into a planning estimate before any
            inspection is booked.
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
            ranges, labeled as market ranges. Lebanon pricing for a
            specific home is confirmed in writing after inspection.
          </p>
        </div>
      </section>

      {/* 7, Fold-in towns */}
      <section className="block" aria-labelledby="neighbors-towns-h">
        <div className="wrap">
          <span className="eyebrow reveal">Around Lebanon</span>
          <h2 id="neighbors-towns-h" className="reveal">
            South Lebanon, Waynesville, and Morrow: The River Towns Lebanon Sheltered
          </h2>
          <p className="lede reveal">
            Three smaller Warren County communities sit in
            Lebanon&apos;s orbit, each with a Little Miami River story
            Lebanon itself was spared. Each is covered here by name,
            with its own facts, because a homeowner in any of them
            faces a different water history from a homeowner on
            Broadway.
          </p>

          <h3 className="reveal" style={{ marginTop: 32 }}>
            Mold Help in South Lebanon: New Houses on an Old Riverfront
          </h3>
          <p className="reveal">
            South Lebanon sits where Turtle Creek meets the Little
            Miami River, and backwater from the river is part of its
            flood character. In January 1937 more than 50 families
            were forced out by floodwater, the event Lebanon watched
            from dry ground as the relief hub. The housing tells the
            opposite story from Lebanon&apos;s core: South Lebanon
            carries the newest housing stock in this part of Ohio,
            with a median build year of 2007. Mold questions there
            split accordingly, riverfront and backwater moisture in
            the older core near the water, and construction-detail
            leaks, finished basements, and warranty questions in the
            newer subdivisions. Basement and attic inspections scoped
            to which South Lebanon a home sits in are the starting
            point. Call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to reach a certified local mold specialist serving the
            Dayton, Ohio area, and see the{" "}
            <Link href="/ohio/dayton/basement-mold-removal/">
              Dayton basement mold page
            </Link>{" "}
            for how below-grade water is scoped.
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Mold Help in Waynesville: A Historic Village on the Little Miami
          </h3>
          <p className="reveal">
            Waynesville is a historic village on the Little Miami
            River, and its defining water memory is isolation: in
            January 1937 floodwater cut the village off while Lebanon,
            inland on Turtle Creek, stayed practically unaffected and
            organized relief. Half of Waynesville&apos;s homes predate
            1980, so the village pairs an old core with a river edge,
            the combination that produces damp basements, ice-dam
            attics in older rooflines, and plaster-cavity leaks that
            hide for seasons. Inspection and testing before a purchase
            or renovation carries particular weight in a village where
            the oldest houses and the river are neighbors. Call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to reach a certified local mold specialist serving the
            Dayton, Ohio area, and see the{" "}
            <Link href="/ohio/dayton/mold-inspection-testing/">
              Dayton inspection and testing page
            </Link>{" "}
            for what a written protocol covers.
          </p>

          <h3 className="reveal" style={{ marginTop: 28 }}>
            Mold Help in Morrow: Where Todd Fork Meets the Little Miami
          </h3>
          <p className="reveal">
            Morrow sits at the meeting of the Little Miami River and
            Todd Fork, and two watercourses wrote its hardest chapter:
            in January 1937 severe flooding left several hundred Morrow
            residents homeless, the worst displacement among
            Lebanon&apos;s neighboring towns that winter. The village
            pairs a riverfront old core with newer building away from
            the water, so mold work there reads the address first,
            flood-history moisture and older foundations near the
            rivers, ordinary roof, plumbing, and finished-basement
            leaks farther out. Emergency drying after high water and
            honest scoping of what wet material can stay are the
            recurring needs. Call{" "}
            <a href={siteConfig.phoneHref}>
              <strong>{siteConfig.phoneDisplay}</strong>
            </a>{" "}
            to reach a certified local mold specialist serving the
            Dayton, Ohio area, and see the{" "}
            <Link href="/ohio/dayton/emergency-mold-removal/">
              Dayton emergency mold page
            </Link>{" "}
            for the first steps after water entry.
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
            walks a Lebanon homeowner room by room: attic deck and
            eaves after a thaw, basement walls and sump after rain,
            plaster walls below bathrooms and roof valleys, and the
            crawl space hatch in a postwar ranch. Notes and dated
            photos from that walk make any later inspection faster and
            any written quote more accurate, and they help a
            historic-district homeowner show exactly which exterior
            elements a repair would touch.
          </p>
          <p className="reveal">
            Three tools pair well with the checklist. The{" "}
            <Link href="/tools/moisture-detective/">moisture detective</Link>{" "}
            helps trace a stain or odor back to a likely water path.
            The <Link href="/tools/mold-identifier/">mold identifier</Link>{" "}
            helps sort visible growth by appearance and location before
            anyone disturbs it. The{" "}
            <Link href="/tools/dew-point/">dew point tool</Link> shows
            when humid air meeting a cool basement wall or crawl-space
            joist turns into condensation, the quiet water source
            behind much summer growth.
          </p>
          <p className="reveal">
            Two guides cover the Lebanon decisions that follow.{" "}
            <Link href="/guides/buying-home/">
              Buying a home with mold questions
            </Link>{" "}
            fits the choice between a Floraville historic home and a
            new Shaker Run or Parkside build, where inspection
            conditions belong in the offer.{" "}
            <Link href="/guides/home-types/">
              Mold by home type
            </Link>{" "}
            fits the rest of the town, from North Broadway duplexes to
            postwar ranches, where the construction era predicts where
            growth hides.
          </p>
        </div>
      </section>

      {/* 9, Neighbors */}
      <section className="block" aria-labelledby="neighbors-h">
        <div className="wrap">
          <span className="eyebrow reveal">Nearby Pages</span>
          <h2 id="neighbors-h" className="reveal">
            Lebanon Anchors the Warren County Corner of the Dayton Set
          </h2>
          <p className="lede reveal">
            The <Link href="/ohio/dayton/">Dayton hub page</Link> covers
            the metro-wide picture: service pages, cost framing, and
            the storm history the Miami Valley shares. Nearby town
            pages carry their own facts rather than copies of this one:{" "}
            <Link href="/ohio/dayton/springboro/">Springboro</Link>, the
            1815 Clear Creek town whose subdivisions were mostly built
            in the 1990s and 2000s;{" "}
            <Link href="/ohio/dayton/franklin/">Franklin</Link>, the
            older Great Miami River city in Warren County; and{" "}
            <Link href="/ohio/dayton/bellbrook/">Bellbrook</Link>, the
            south Greene County city near the Little Miami. Lebanon
            remains the county-seat anchor: oldest core, Turtle Creek,
            and the relief-hub story none of its neighbors can tell.
          </p>
          <p className="disclaimer reveal">
            Partner disclosure: MoldMelt is a referral and information
            service. MoldMelt connects homeowners with certified local
            mold specialists serving the Dayton, Ohio area, and
            publishes local guidance and published market ranges so a
            homeowner can judge a written quote against evidence. Call{" "}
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
          <span className="eyebrow reveal">Lebanon Questions</span>
          <h2 id="faq-h" className="reveal">
            Lebanon Mold Questions, Answered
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
        title="Mold Inspection in Lebanon"
        sub="A certified local mold specialist serving the Dayton, Ohio area can map the moisture, scope the job, and put the price in writing."
      />
    </>
  );
}
