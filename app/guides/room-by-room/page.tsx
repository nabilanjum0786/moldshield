import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Where Mold Hides: Room-by-Room Inspection Guide | ${siteConfig.brandName}`,
  description:
    "The five most common indoor mold locations — bathroom, window sills, HVAC vents, exterior-wall closets, under sinks. What causes it, what to look for, and your first action in each spot.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/room-by-room/` },
};

const ROOMS = [
  {
    id: "bathroom",
    eyebrow: "Spot #1",
    name: "The Shower and Bathroom",
    cause:
      "A bathroom produces gallons of water vapor per shower. Without a fan that actually moves air outside (not into the attic), that vapor condenses on walls, ceilings, grout, and window frames — and stays there for hours.",
    lookFor: [
      "Pink, orange, or black film on grout and caulk lines — the earliest visible sign",
      "Peeling or bubbling paint near the shower, a sign moisture is behind it",
      "A musty smell that lingers after the room has dried — growth may be behind tile or in the wall",
      "Check the bath fan: hold toilet paper to the grille while it's running. If it won't hold, the fan is undersized or vented wrong",
    ],
    action:
      "Run the bath fan during every shower and for 30 minutes after. If mold is only on the surface of tile or grout, scrub with detergent and water and dry completely. Mold behind caulk, in drywall, or a persistent smell means a deeper problem — get an inspection before it spreads into the wall cavity.",
  },
  {
    id: "windows",
    eyebrow: "Spot #2",
    name: "Window Sills and Frames",
    cause:
      "In cold weather, warm indoor air hits cold glass and frames, and the moisture in it condenses. Water pools on sills and seeps into the frame and surrounding drywall — a slow, repeating wet cycle all winter long.",
    lookFor: [
      "Black speckling on the sill, frame, or the drywall just below the window",
      "Standing water or heavy condensation on glass on cold mornings",
      "Rotted or soft wood trim around older windows",
      "Blinds or curtains that stay damp against the glass",
    ],
    action:
      "Wipe condensation off glass and sills on cold mornings — it takes seconds and breaks the wet cycle. Keep blinds slightly open so air circulates over the glass. If the frame wood is soft or the drywall below is swollen, the moisture has gone deeper than the surface; replacement, not wiping, is the fix.",
  },
  {
    id: "hvac",
    eyebrow: "Spot #3",
    name: "HVAC Vents and Ductwork",
    cause:
      "Air conditioning cools air below its dew point, so condensation forms on cold duct surfaces — especially in hot, humid attics and crawl spaces. Dust plus condensate is mold food, and once growth starts in the ductwork, the system distributes spores through the whole house every cycle.",
    lookFor: [
      "Musty smell that gets stronger when the AC or heat kicks on",
      "Visible growth or dust buildup on supply registers",
      "Water staining on the air handler cabinet or around duct boots",
      "A drain pan that's full, slimy, or overflowing",
    ],
    action:
      "Check the condensate drain line and pan first — a clogged drain is the most common cause and the easiest fix. Change the filter on schedule. Never try to clean inside ductwork yourself with bleach or foggers; HVAC mold work needs containment so you don't blow spores everywhere. This one is a professional call.",
  },
  {
    id: "closets",
    eyebrow: "Spot #4",
    name: "Closets on Exterior Walls",
    cause:
      "Closets against outside walls get cold in winter while the rest of the room stays warm. Clothes and boxes block airflow, so the wall behind them condenses quietly — and nobody opens a packed closet until spring.",
    lookFor: [
      "Musty smell when you open the closet door",
      "Spots on the back wall, baseboard, or the wall side of stored boxes",
      "Shoes, handbags, or stored clothes with white or green growth on them",
      "Damp feeling on the wall behind hanging clothes",
    ],
    action:
      "Pull everything away from the exterior wall and leave a few inches of air gap — that alone often breaks the cycle. If there's growth on the wall itself, clean small surface areas with detergent and water and dry them. Growth behind baseboards or a spreading patch means the wall is wet inside; it needs professional drying and assessment.",
  },
  {
    id: "basement",
    eyebrow: "Spot #6",
    name: "The Basement",
    cause:
      "A basement is a concrete box holding back soil and groundwater on every side. Water enters through foundation cracks, the floor-wall joint, and window wells — and once inside, it soaks drywall, carpet pad, and stored boxes that nobody inspects for months. Finished basements are worse than unfinished ones, because the finished wall hides the water behind it.",
    lookFor: [
      "White powdery efflorescence on foundation walls — water migrating through the masonry",
      "A water line or staining at the floor-wall joint after heavy rain",
      "Musty smell that is stronger in the basement than upstairs, especially after a storm",
      "Swollen baseboards or damp carpet along the below-grade walls",
    ],
    action:
      "Check the outside first: soil should slope away from the foundation and downspouts should carry water well clear of the walls. Inside, a moisture meter survey tells you whether the wall behind the finish is wet — do not just dry the surface. Basement jobs are the expensive end of remediation, commonly $3,000–$10,000+, so catching a basement problem while it is small is worth more here than anywhere else in the house.",
  },
  {
    id: "attic",
    eyebrow: "Spot #7",
    name: "The Attic",
    cause:
      "Attics collect moisture from below: warm, wet air from bathrooms and kitchens rises through ceiling gaps, and bath fans that vent into the attic instead of outside dump gallons of vapor onto cold roof sheathing all winter. Add a roof leak and you have two moisture sources feeding the same framing.",
    lookFor: [
      "Frost or dampness on the underside of the roof sheathing in winter",
      "Dark staining on rafters or sheathing, especially near bath fan terminations",
      "A musty smell at the attic access hatch",
      "Insulation that is compressed, stained, or damp to the touch",
    ],
    action:
      "Confirm every bath fan vents outside through the roof or a gable wall — not into the attic. Check the roof flashing and vents after heavy rain. Attic growth on framing is a professional call: the space is tight, the dust is heavy, and disturbing growth without containment spreads spores down into the living space through the ceiling gaps.",
  },
  {
    id: "kitchen",
    eyebrow: "Spot #8",
    name: "The Kitchen",
    cause:
      "A kitchen stacks the risks: a dishwasher that leaks a little on every cycle, a refrigerator water line with a slow drip, a sink with the same dark-cabinet problem as every bathroom, and steam from cooking that condenses on cold exterior walls and windows.",
    lookFor: [
      "A swollen or soft floor in front of the dishwasher or refrigerator",
      "Musty smell when you open the under-sink cabinet",
      "Water stains on the cabinet floor that reappear after wiping",
      "Peeling caulk or grout around the sink and backsplash where water gets behind the finish",
    ],
    action:
      "Empty the under-sink cabinet and run the faucet and dishwasher while watching the connections — leaks often only show under pressure. Pull the dishwasher and refrigerator out far enough to check the floor beneath them once a year. If the subfloor is soft or the growth keeps coming back after cleaning, the floor is compromised and removal beats another round of wiping.",
  },
  {
    id: "laundry",
    eyebrow: "Spot #9",
    name: "The Laundry Room",
    cause:
      "A laundry room combines a water supply, a drain, heat, and humidity in a small, often windowless space. A washing machine supply hose leak, a slow drain backup, or a dryer venting indoors all feed mold — and a damp laundry room rarely gets the ventilation a bathroom does.",
    lookFor: [
      "Dampness or staining on the wall behind the washing machine",
      "A musty smell that is strongest on laundry day",
      "Supply hoses that are bulging, cracked, or older than you can remember",
      "Lint and moisture around a dryer vent that terminates indoors or into the attic",
    ],
    action:
      "Check the supply hoses and the drain connection every few months, and replace hoses at the first sign of bulging or cracking. Confirm the dryer vents outside — never indoors and never into the attic. Run the room's exhaust fan, or leave the door open after a load, so the humidity from the wash does not sit in the room for hours.",
  },
  {
    id: "crawlspace",
    eyebrow: "Spot #10",
    name: "The Crawl Space",
    cause:
      "A crawl space is a shallow, dark, poorly ventilated void under the house, directly beneath the floor you walk on. Ground moisture evaporates up into it, plumbing and ductwork run through it, and any leak lands on wood framing and subflooring with almost no drying potential. In summer, humid air condenses on cool ducts and joists.",
    lookFor: [
      "A musty smell in ground-floor rooms that is stronger near the floor than at head height",
      "Soft spots in the floor above, especially near plumbing fixtures",
      "Standing water or wet soil visible from the access after rain",
      "Soaked, compressed insulation hanging under the floor",
    ],
    action:
      "Do not crawl in yourself without protective gear — the space is tight, dusty, and full of spores if growth is present. A professional moisture-meter survey from the access finds the wet framing without guesswork. Crawl-space work is a professional call: it needs containment thinking and proper protective equipment, and the fix is usually below the floor, not on its surface.",
  },
];

const FAQS = [
  {
    question: "What is the most common place for mold in a house?",
    answer:
      "Bathrooms and anywhere plumbing meets a dark cabinet — under sinks, around showers and tubs. These spots combine the three things mold needs: moisture, darkness, and poor airflow. After that, the usual suspects are window sills in winter, HVAC drain pans, closets on exterior walls, basements after heavy rain, and attics where bath fans vent indoors.",
  },
  {
    question: "Should I check the attic and crawl space myself?",
    answer:
      "Look from the access, but do not crawl in without protective gear. Attics and crawl spaces are tight, dusty, and full of spores if growth is present — and disturbing growth without containment spreads it into the living space. A professional moisture-meter survey from the access finds the wet framing without guesswork, and it is the safer way to check both spaces.",
  },
  {
    question: "How often should I walk the house looking for mold?",
    answer:
      "A short walk-through twice a year catches most problems while they are small: after the first heavy rain of spring (basement and lowest level), at the start of summer (HVAC drain and laundry connections), and at the start of winter (window sills and closets on exterior walls). After any leak, check the affected area daily until it is verified dry — the EPA's 24–48 hour window is the clock that matters.",
  },
  {
    question: "I can smell mold but can't see it. Where is it?",
    answer:
      "If you can smell it but can't see it, it's behind something — inside a wall cavity, under flooring, above a ceiling, or in ductwork. Musty odor is volatile compounds the mold releases; it travels through gaps that are too small to see through. Don't tear open walls yourself — a moisture meter survey by a professional finds the source without demolition guesswork.",
  },
  {
    question: "How fast does mold grow after a leak?",
    answer:
      "The EPA's rule: mold can begin growing within 24 to 48 hours of materials getting wet. That's why the first action after any leak is always the same — stop the water, then dry everything completely within that window. The clock starts when the water stops, not when you notice.",
  },
];

export default function RoomByRoomPage() {
  const url = `${siteConfig.siteUrl}/guides/room-by-room/`;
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
          { name: "Room-by-Room Mold Guide" },
        ]}
      />
      <HubHero
        h1="Where Mold Hides: Room by Room"
        answer="Mold grows where moisture sits still. These five spots produce the majority of residential mold calls — for each one, you get the common moisture cause, what to look for, and the first action to take. This is general homeowner guidance, not a substitute for an inspection."
      />

      {ROOMS.map((room, i) => (
        <section
          key={room.id}
          className={i % 2 === 1 ? "block alt" : "block"}
          aria-labelledby={room.id}
        >
          <div className="wrap">
            <span className="eyebrow reveal">{room.eyebrow}</span>
            <h2 id={room.id} className="reveal">
              {room.name}
            </h2>
            <div className="richtext">
              <p>
                <strong>Common moisture cause:</strong> {room.cause}
              </p>
              <h3>What to look for</h3>
              <ul>
                {room.lookFor.map((item) => (
                  <li key={item.slice(0, 24)}>{item}</li>
                ))}
              </ul>
              <h3>First action</h3>
              <p>{room.action}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="block" aria-labelledby="walkthrough-routine">
        <div className="wrap">
          <span className="eyebrow reveal">The routine</span>
          <h2 id="walkthrough-routine" className="reveal">
            The Whole-House Walk-Through: A 30-Minute Routine
          </h2>
          <div className="richtext">
            <p>
              Ten spots are a lot to remember, so here is the routine that
              covers all of them in one pass. Twice a year — once after the
              first heavy rain of spring, once at the start of winter — walk
              the house top to bottom with a flashlight and your nose. The
              whole thing takes about thirty minutes.
            </p>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Start at the top: the attic access.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Open the hatch and smell. Frost or dampness on the
                    sheathing, dark staining on rafters, or a musty smell
                    means moisture is rising from below — usually a bath fan
                    venting into the attic.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Work down through the bedrooms.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Check window sills for condensation and speckling, and
                    open every closet on an exterior wall — pull clothes
                    away from the back wall and check the baseboard behind
                    them.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Bathrooms and kitchen.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Test each bath fan with the tissue trick, open every
                    under-sink cabinet, and check grout and caulk lines in
                    the shower. Run the faucet and dishwasher while watching
                    the connections — leaks often only show under pressure.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  4
                </span>
                <div>
                  <strong>HVAC and laundry.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Check the condensate drain pan and line, change the
                    filter on schedule, and confirm the dryer vents outside.
                    A musty smell that gets stronger when the system kicks on
                    means the problem is in the system.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  5
                </span>
                <div>
                  <strong>Finish at the bottom: basement and crawl space access.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Look for efflorescence, water lines at the floor-wall
                    joint, and musty smell after rain. Check the outside too:
                    soil sloping away from the foundation and downspouts
                    carrying water clear of the walls.
                  </p>
                </div>
              </li>
            </ol>
            <p>
              Write down anything you find — the room, the spot, the date —
              and keep the notes with your maintenance file. A dated note
              that says "musty smell, north basement wall, after the April
              storm" is worth more than a memory, and it is the first thing
              an inspector will ask for. And if anything on the walk smells
              musty but you cannot see it, remember the rule: it is behind
              something, and a moisture-meter survey finds it without
              demolition guesswork.
            </p>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="when-pro">
        <div className="wrap">
          <span className="eyebrow reveal">The bright line</span>
          <h2 id="when-pro" className="reveal">
            When a Room Check Becomes a Professional Call
          </h2>
          <div className="richtext">
            <p>
              Most of the checks on this page are things a homeowner can do
              with a flashlight and a nose. A few findings mean the check is
              over and a professional takes it from there:
            </p>
            <ul>
              <li>
                <strong>The affected area is larger than about 10 square
                feet.</strong> The widely cited EPA guideline draws the
                homeowner line there — above it, containment and professional
                equipment are the job, not an upgrade.
              </li>
              <li>
                <strong>Mold is in the HVAC system or ductwork.</strong>{" "}
                Disturbing it spreads spores through the whole house every
                cycle. Never try to clean inside ductwork yourself with
                bleach or foggers.
              </li>
              <li>
                <strong>Mold is behind walls, under floors, or above
                ceilings.</strong> You cannot assess what you cannot see, and
                a moisture-meter survey finds the source without demolition
                guesswork.
              </li>
              <li>
                <strong>The moisture source is still active</strong> — an
                ongoing leak or flooding. Drying and cleaning mean nothing
                until the water stops.
              </li>
              <li>
                <strong>Anyone in the home has asthma, severe allergies, or a
                weakened immune system.</strong> In that case, leave it to a
                professional regardless of the patch size.
              </li>
            </ul>
            <p>
              A free inspection maps every suspicious spot with moisture
              meters and tells you which ones matter and which do not — with
              written findings and no obligation. That is the right next step
              for any room on this page that crossed the line above.
            </p>
          </div>
        </div>
      </section>

      <section className="block" aria-labelledby="smell">
        <div className="wrap">
          <span className="eyebrow reveal">The nose knows</span>
          <h2 id="smell" className="reveal">
            The Smell Test: Your Early Warning System
          </h2>
          <div className="richtext">
            <blockquote className="speakable">
              If you can smell mold but can't see it, it's behind something —
              inside a wall, under a floor, above a ceiling, or in the ducts.
              That musty, earthy smell is your signal to investigate, not to
              spray air freshener.
            </blockquote>
            <p>
              Not sure what you're looking at? Our{" "}
              <Link href="/tools/mold-identifier/">visual mold identifier</Link>{" "}
              walks you through identifying common growth by look and location.
              And if symptoms in your household ease when you're away from home
              and return when you're back, that pattern is worth mentioning to
              both your inspector and your doctor.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Room-by-Room: Quick Answers" />

      <CtaBand
        title="Found something you're unsure about?"
        sub="A free inspection maps every suspicious spot with moisture meters — and tells you which ones matter and which don't. No obligation, written findings."
      />
    </>
  );
}
