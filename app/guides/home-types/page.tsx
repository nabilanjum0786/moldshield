import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mold Risk by Home Type: Slab Ranches, Brick Homes, Manufactured Homes | ${siteConfig.brandName}`,
  description:
    "Why 1960s slab ranches, 1920s brick homes, and manufactured homes each grow mold differently — what to check in each home type, in plain terms.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/home-types/` },
};

const FAQS = [
  {
    question: "Do older homes really have more mold risk?",
    answer:
      "In general, yes. The Census Bureau tracks housing age (year-built buckets) in its American Community Survey because older homes tend to have more moisture entry points: older plumbing, older roofs, settled foundations, and materials installed before modern moisture standards. The link is housing age and maintenance history, not age alone — a well-maintained 1920s home can outperform a neglected 2000s one.",
  },
  {
    question: "Why is a slab foundation a mold risk?",
    answer:
      "With a slab-on-grade home, plumbing runs under the concrete slab. A slow supply or drain leak there has nowhere to go but up into flooring and wall framing, and you can't see it happening. Warning signs include unexplained water-bill increases, warm spots on the floor, and musty baseboards.",
  },
  {
    question: "Is brick a problem for mold?",
    answer:
      "Older solid-brick walls (no air cavity) absorb rainwater, and deteriorated mortar joints let water wick inward. Inside, that moisture feeds mold in plaster and framing. Look for white powdery efflorescence on masonry — it's a sign water is migrating through — and check mortar joints regularly.",
  },
  {
    question: "Why do manufactured homes get mold in the floor?",
    answer:
      "Manufactured homes have plumbing and ductwork tucked into a shallow under-floor space sealed by a belly board (underbelly membrane). Tears in the belly board, condensation on ducts, or a slow plumbing drip trap moisture against wood and particleboard flooring — which softens and molds from the inside out.",
  },
  {
    question: "Do finished basements have more mold risk than unfinished ones?",
    answer:
      "A finished basement hides moisture better, which makes it riskier in practice. In an unfinished basement you can see a water line on the foundation wall or efflorescence on the masonry; in a finished one, the same water is soaking the back of the drywall and the carpet pad where nobody looks. If your finished basement smells musty after heavy rain, get a moisture-meter survey — the problem is usually behind the finished wall, not on it.",
  },
  {
    question: "Do new homes get mold?",
    answer:
      "Yes. Newer homes are built tighter, which is good for energy and bad for moisture when ventilation is wrong: a bath fan that vents into the attic, an air conditioner that short-cycles and never dehumidifies, or a window or flashing defect in the first year can all feed mold. New does not mean dry — it means the moisture hides in newer places.",
  },
  {
    question: "What is the single best check for any home type?",
    answer:
      "Watch indoor humidity and watch for water. Keep indoor relative humidity below 60% (ideally 30–50%, per EPA guidance), dry wet materials within 24–48 hours, and check the usual hiding spots — under sinks, around windows, in closets on exterior walls, and wherever plumbing meets a wall — after heavy rain or a leak. The home type changes where the water hides; the rules for stopping it do not change.",
  },
];

export default function HomeTypesPage() {
  const url = `${siteConfig.siteUrl}/guides/home-types/`;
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
          { name: "Mold Risk by Home Type" },
        ]}
      />
      <HubHero
        h1="Mold Risk by Home Type"
        answer="Mold doesn't care about your home's style — it cares about how your home was built. Three common American home types each hide moisture in different places. The playbooks below are general building-science guidance: they tell you why your home type is vulnerable and exactly what to check."
      />

      <section className="block" aria-labelledby="slab">
        <div className="wrap">
          <span className="eyebrow reveal">General guidance</span>
          <h2 id="slab" className="reveal">
            The 1960s Slab Ranch
          </h2>
          <div className="richtext">
            <p>
              <strong>Why it's vulnerable:</strong> a slab-on-grade ranch has
              no basement and no crawl space — the concrete slab is the ground
              floor. Water supply and drain lines run <em>through or under</em>{" "}
              the slab, and post-tension or rebar-era plumbing from the
              1960s–70s is now reaching the age where pinhole leaks and joint
              failures get common. A slow leak under the slab saturates the soil
              and wicks up through the concrete into flooring and the bottom
              plates of walls, hidden from view. Without a basement, there is
              no early-warning space where you'd spot the problem first.
            </p>
            <h3>What to check</h3>
            <ul>
              <li>
                <strong>Your water bill.</strong> A spike with no lifestyle
                change is the classic first sign of a slab leak.
              </li>
              <li>
                <strong>Warm or damp spots on the floor</strong> — feel barefoot
                for unusual warmth (hot-water line) or cool dampness.
              </li>
              <li>
                <strong>Baseboards and lower wall sections</strong> for musty
                smell, swelling, or discoloration, especially near bathrooms
                and kitchens.
              </li>
              <li>
                <strong>Slab-edge drainage outside</strong> — soil should slope
                away from the slab; standing water against the edge feeds
                wicking.
              </li>
            </ul>
            <p>
              Catching this early matters: drying out wet materials within{" "}
              <strong>24–48 hours</strong> (the EPA's window before mold can
              germinate) is much cheaper than remediating a slab leak that's
              been feeding for months. Our{" "}
              <Link href="/tools/humidity-log/">humidity log</Link> helps you
              track suspicious dampness before you call.
            </p>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="brick">
        <div className="wrap">
          <span className="eyebrow reveal">General guidance</span>
          <h2 id="brick" className="reveal">
            The 1920s Brick Home
          </h2>
          <div className="richtext">
            <p>
              <strong>Why it's vulnerable:</strong> pre-war brick homes were
              built with solid multi-wythe masonry — several brick layers thick
              with no air cavity and no wall ventilation. Brick and old lime
              mortar are porous; they absorb wind-driven rain and wick it
              inward. After a century, mortar joints crack and erode, and the
              plaster applied directly to the masonry gives mold a food source
              the moment it stays damp. These homes also tend to have stone or
              brick foundations that wick groundwater, and original windows and
              flashing long past their service life.
            </p>
            <h3>What to check</h3>
            <ul>
              <li>
                <strong>Efflorescence</strong> — white powdery residue on brick
                or basement walls. It means water is migrating through the
                masonry.
              </li>
              <li>
                <strong>Mortar joints</strong> — crumbling or missing mortar is
                an open invitation for rain intrusion.
              </li>
              <li>
                <strong>Exterior walls inside</strong> — closets and furniture
                placed against solid-brick exterior walls trap condensation;
                check behind them for musty smell or staining. (See our{" "}
                <Link href="/guides/room-by-room/">room-by-room guide</Link>.)
              </li>
              <li>
                <strong>Foundation walls and floor-wall joint</strong> after
                heavy rain — the first place groundwater shows up.
              </li>
            </ul>
            <p>
              <strong>The honest ceiling:</strong> you can't retrofit a wall
              cavity into a solid-brick wall cheaply. The win is managing water
              at the source — repoint failing mortar, keep gutters and grading
              right, and ventilate the interior side so walls can dry.
            </p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="manufactured">
        <div className="wrap">
          <span className="eyebrow reveal">General guidance</span>
          <h2 id="manufactured" className="reveal">
            The Manufactured Home
          </h2>
          <div className="richtext">
            <p>
              <strong>Why it's vulnerable:</strong> manufactured homes pack
              plumbing and heating ducts into a shallow under-floor space,
              sealed underneath by a belly board (underbelly membrane). That
              design traps trouble: a torn or sagging belly board lets ground
              moisture and cold air in, ducts sweat condensation in humid
              weather, and any plumbing drip lands on wood and particleboard
              subflooring that has almost no drying potential. Because the
              vulnerable layer is sandwiched between the belly board and the
              floor you walk on, damage grows invisibly until the floor gets
              soft.
            </p>
            <h3>What to check</h3>
            <ul>
              <li>
                <strong>Soft spots in the floor</strong> — especially around
                toilets, tubs, washing machines, and the water heater. Soft
                means the subfloor is already compromised.
              </li>
              <li>
                <strong>The belly board</strong> — look for tears, sagging, or
                sections hanging open underneath the home.
              </li>
              <li>
                <strong>Under-floor insulation</strong> — soaked, compressed
                insulation holds moisture against the subfloor; it's usually
                removed during remediation.
              </li>
              <li>
                <strong>Duct sweating</strong> — condensation on under-floor
                ductwork in summer means humidity is winning; insulating and
                sealing the belly board helps.
              </li>
            </ul>
            <p>
              Under-floor work in manufactured homes is physically tight and
              dusty — this is one home type where a professional inspection is
              worth it before the floor goes soft.{" "}
              <Link href="/tools/mold-identifier/">
                Our visual mold identifier
              </Link>{" "}
              can help you classify what you're seeing first.
            </p>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="housing-age">
        <div className="wrap">
          <span className="eyebrow reveal">Why this works</span>
          <h2 id="housing-age" className="reveal">
            Housing Age and Mold Risk
          </h2>
          <div className="richtext">
            <p>
              The US Census Bureau tracks housing age (the share of homes built
              before certain years, via its American Community Survey) for every
              town we serve, because it correlates with mold calls: older
              housing stock means older roofs, older plumbing, settled
              foundations, and more moisture entry points. The honest link is{" "}
              <strong>housing age and maintenance history</strong> — never "old
              homes cause mold." A maintained 1920s brick house with repointed
              mortar and working drainage will outperform a neglected 2000s
              build with a failed bath fan every time.
            </p>
            <p>
              Whatever your home type, the non-negotiable rules are the same:
              keep indoor humidity below 60% (ideally 30–50%, per EPA guidance),
              dry wet materials within 24–48 hours, and fix the moisture source
              before treating the mold.
            </p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="split-level">
        <div className="wrap">
          <span className="eyebrow reveal">General guidance</span>
          <h2 id="split-level" className="reveal">
            The Split-Level and the Finished Basement
          </h2>
          <div className="richtext">
            <p>
              <strong>Why it is vulnerable:</strong> a split-level puts a
              finished living space half below grade, which means one or two
              walls of the lower level are foundation walls holding back soil
              and groundwater. Add carpet and drywall over those walls and
              you have the worst combination in residential mold: a moisture
              source you cannot see, feeding porous materials you cannot
              inspect. A finished basement hides water better than an
              unfinished one — in an unfinished basement you can see a water
              line on the foundation wall or white powdery efflorescence on
              the masonry; in a finished one, the same water is soaking the
              back of the drywall and the carpet pad where nobody looks.
            </p>
            <h3>What to check</h3>
            <ul>
              <li>
                <strong>The musty smell after heavy rain.</strong> If the
                lower level smells musty for a day or two after a storm and
                then fades, water is getting in and drying slowly behind the
                finished walls.
              </li>
              <li>
                <strong>Baseboards on the below-grade walls</strong> for
                swelling, discoloration, or a musty smell — the first place
                a finished wall shows its hidden moisture.
              </li>
              <li>
                <strong>Carpet along the foundation walls</strong> for
                dampness or a musty smell, especially in the lowest corners.
              </li>
              <li>
                <strong>Outside grading and gutters.</strong> Soil should
                slope away from the foundation and downspouts should carry
                water well clear of the walls; most below-grade moisture
                starts at the surface, not underground.
              </li>
            </ul>
            <p>
              Basement jobs are also the expensive end of remediation —
              commonly $3,000–$10,000+ — because of the area involved and the
              drying required. That is the reason to catch a finished-basement
              problem with a moisture meter while it is still small, instead
              of discovering it when the carpet comes up.
            </p>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="two-story">
        <div className="wrap">
          <span className="eyebrow reveal">General guidance</span>
          <h2 id="two-story" className="reveal">
            The 1970s–90s Suburban Two-Story
          </h2>
          <div className="richtext">
            <p>
              <strong>Why it is vulnerable:</strong> the suburban two-story
              is not a dramatic risk, which is exactly its risk — nobody
              suspects it. Its moisture problems are quiet and systemic: bath
              fans that vent into the attic instead of outside, dumping warm
              wet air onto cold roof sheathing winter after winter; air
              conditioning that cools the house but never runs long enough to
              dehumidify it; and plumbing stacked in shared walls, so a slow
              leak in an upstairs bathroom feeds the ceiling and framing of
              the room below before anyone notices a stain.
            </p>
            <h3>What to check</h3>
            <ul>
              <li>
                <strong>The attic in winter.</strong> Frost or dampness on
                the underside of the roof sheathing, or a musty smell at the
                attic access, points at bath fans venting into the attic or
                warm air leaking past the ceiling.
              </li>
              <li>
                <strong>Upstairs bathrooms.</strong> A bath fan that will not
                hold toilet paper to the grille is undersized or vented wrong;
                peeling paint near the shower means moisture is behind it.
              </li>
              <li>
                <strong>Ceilings under upstairs plumbing.</strong> Staining,
                bubbling paint, or sagging under a bathroom or laundry room
                means a leak above — even a small one.
              </li>
              <li>
                <strong>Closets on exterior walls upstairs.</strong> The
                same cold-wall condensation pattern as anywhere else, made
                worse by clothes and boxes blocking airflow.
              </li>
            </ul>
            <p>
              The fix pattern is unglamorous and effective: vent every bath
              fan outside, confirm the air conditioner is dehumidifying as
              well as cooling, and treat any ceiling stain under plumbing as
              a leak until a moisture meter says otherwise. See our{" "}
              <Link href="/guides/room-by-room/">room-by-room guide</Link>{" "}
              for the same checks room by room.
            </p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="crawl-space">
        <div className="wrap">
          <span className="eyebrow reveal">General guidance</span>
          <h2 id="crawl-space" className="reveal">
            The Older Home With a Crawl Space
          </h2>
          <div className="richtext">
            <p>
              <strong>Why it is vulnerable:</strong> a crawl space is a
              shallow, dark, poorly ventilated void under the house — and it
              sits directly under the floor you walk on. Ground moisture
              evaporates up into it, plumbing and ductwork run through it, and
              any leak lands on wood framing and subflooring with almost no
              drying potential. In summer, humid air enters through vents and
              condenses on the cool ductwork and floor joists; in winter, a
              plumbing drip does the same job slowly. Because the vulnerable
              layer is sandwiched between the ground and the floor, damage
              grows invisibly until the floor gets soft or the smell reaches
              the living space.
            </p>
            <h3>What to check</h3>
            <ul>
              <li>
                <strong>The smell at floor level.</strong> A musty smell in
                ground-floor rooms that is stronger near the floor than at
                head height points downward, at the crawl space.
              </li>
              <li>
                <strong>Soft spots in the floor</strong> — especially around
                toilets, tubs, washing machines, and the water heater. Soft
                means the subfloor is already compromised.
              </li>
              <li>
                <strong>Standing water or wet soil</strong> in the crawl
                space after rain, and any plumbing drip you can see from the
                access.
              </li>
              <li>
                <strong>Insulation under the floor.</strong> Soaked,
                compressed insulation holds moisture against the subfloor and
                is usually removed during remediation.
              </li>
            </ul>
            <p>
              Crawl-space work is physically tight and dusty — like
              under-floor work in a manufactured home, this is one place
              where a professional inspection is worth it before the floor
              goes soft. A moisture-meter survey finds the wet framing
              without guesswork.
            </p>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="newer-builds">
        <div className="wrap">
          <span className="eyebrow reveal">General guidance</span>
          <h2 id="newer-builds" className="reveal">
            Newer Builds Are Not Immune
          </h2>
          <div className="richtext">
            <p>
              It is tempting to assume a house built in the last twenty years
              is safe. Newer homes are built tighter, which is good for
              energy and bad for moisture when ventilation is wrong. A tight
              house with a bath fan venting into the attic, an air
              conditioner that short-cycles and never dehumidifies, or a
              window or flashing defect in the first year can grow mold just
              as fast as a 1920s brick home — the moisture simply hides in
              newer places.
            </p>
            <p>
              The other new-home trap is the construction window itself. A
              house framed in wet weather, or a slab that never fully dried
              before flooring went down, can carry trapped moisture into its
              first year of occupation. If a new home smells musty in its
              first humid summer, do not assume it is "new house smell" —
              check the bath fans, check the HVAC drain, and check the rooms
              where plumbing meets walls. New does not mean dry.
            </p>
            <p>
              The honest link, as with housing age, is never age alone. A
              maintained 1920s brick house with repointed mortar and working
              drainage will outperform a neglected 2000s build with a failed
              bath fan every time. What matters is the moisture history of
              the specific house — and that is something an inspection can
              measure, whatever the year on the deed.
            </p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="seasonal-checks">
        <div className="wrap">
          <span className="eyebrow reveal">The routine</span>
          <h2 id="seasonal-checks" className="reveal">
            Seasonal Checks by Home Type
          </h2>
          <div className="richtext">
            <p>
              The checks change with the season, and the home type decides
              which check matters most. A short routine, twice a year, catches
              most problems while they are still small.
            </p>
            <ul>
              <li>
                <strong>After the first heavy rain of spring:</strong> walk
                the basement or lowest level of any home type. Look for water
                lines, efflorescence, and musty smell — especially in slab
                ranches, split-levels, and finished basements, where the
                below-grade walls take the water first.
              </li>
              <li>
                <strong>At the start of summer:</strong> check the HVAC drain
                pan and condensate line, and look for condensation on
                under-floor ductwork in manufactured homes and crawl-space
                homes. Summer humidity is when ducts sweat and drain pans
                overflow.
              </li>
              <li>
                <strong>At the start of winter:</strong> check window sills
                and frames for condensation, and check closets on exterior
                walls — solid-brick homes and two-stories both condense on
                cold walls in winter, and packed closets hide it until
                spring.
              </li>
              <li>
                <strong>After any leak, any season:</strong> dry wet materials
                within 24–48 hours, per the EPA's window before mold can
                germinate. The clock starts when the water stops, not when
                you notice.
              </li>
            </ul>
            <p>
              Whatever your home type, the non-negotiable rules are the same:
              keep indoor humidity below 60% (ideally 30–50%, per EPA
              guidance), dry wet materials within 24–48 hours, and fix the
              moisture source before treating the mold. Our{" "}
              <Link href="/tools/humidity-log/">humidity log</Link> helps you
              track suspicious dampness before you call.
            </p>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="ask-inspector">
        <div className="wrap">
          <span className="eyebrow reveal">Before you book</span>
          <h2 id="ask-inspector" className="reveal">
            What to Ask an Inspector About Your Home Type
          </h2>
          <div className="richtext">
            <p>
              A good inspector adjusts the inspection to the house in front
              of them. Before you book, tell them the home type and ask
              three questions: where does this type usually hide moisture,
              will you moisture-meter the rooms around the visible growth
              as well as the growth itself, and will the report name the
              moisture source or only the mold? If the answer to any of
              those is vague, the inspection will be vague too.
            </p>
            <p>
              After the inspection, the report should answer the same five
              questions for any home type: where exactly, how extensive,
              what is the moisture source, what are the moisture readings,
              and what was tested, if anything. Size decides whether the job
              is a small cleanup or a professional remediation — the widely
              cited EPA guideline draws the homeowner line around 10 square
              feet — and the moisture source decides whether the job will
              hold. Keep the report with your maintenance file: when you
              sell someday, it is the first page of the proof that the
              problem was handled properly.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Home Types: Quick Answers" />

      <CtaBand
        title="Know your home type, not sure about the moisture?"
        sub="Free inspection. We'll map the moisture, identify your home's weak points, and leave you a written plan — no obligation."
      />
    </>
  );
}
