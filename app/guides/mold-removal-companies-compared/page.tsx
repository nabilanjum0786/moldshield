import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mold Removal Companies Compared: National Chains vs Local Specialists`,
  description:
    "How mold removal companies compare in Rochester, NY: national chains like SERVPRO, local specialists, and MoldMelt's model, plus how to choose.",
  alternates: {
    canonical: `${siteConfig.siteUrl}/guides/mold-removal-companies-compared/`,
  },
};

const FAQS = [
  {
    question: "Which is better: a national chain or a local mold removal company?",
    answer:
      "Neither type is better by definition. A national brand name tells you the company is large, and a local name tells you it is based nearby, but neither tells you who will actually do the work in your home, what their scope includes, or whether they fix the moisture source. Judge any company, of either type, on a written scope, containment, a moisture fix, a fixed written quote, and verification after the work.",
  },
  {
    question: "Why is SERVPRO the company to beat in Rochester?",
    answer:
      "In our October 2026 Rochester seed research, SERVPRO ranked in nearly every Rochester town we tracked, more than any other mold removal company. That makes it the most visible competitor in the metro, and the benchmark any Rochester mold company is measured against for visibility. Visibility in search results is not a quality rating, and it says nothing about price or workmanship.",
  },
  {
    question: "What should I ask any mold removal company before hiring them?",
    answer:
      "Ask for a written scope of work, what containment they will use, how they will fix the moisture source feeding the mold, a fixed written quote, and how the work will be verified when it is done. Ask who will actually do the work in your home. If a company cannot answer those questions in writing before you sign, keep looking, whatever size the company is.",
  },
];

export default function MoldRemovalCompaniesComparedPage() {
  const url = `${siteConfig.siteUrl}/guides/mold-removal-companies-compared/`;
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
          { name: "Mold Removal Companies Compared" },
        ]}
      />
      <HubHero
        h1="Mold Removal Companies Compared: National Chains vs Local Specialists"
        answer="Rochester homeowners searching for mold removal meet the same names again and again: big national chains, a few Rochester locals, and mold-only specialists like MoldMelt. This page compares them honestly, using only what our October 2026 Rochester research actually found, and explains how to choose between them."
      />

      {/* What this comparison is based on */}
      <section className="block" aria-labelledby="basis">
        <div className="wrap">
          <span className="eyebrow reveal">How this page was built</span>
          <h2 id="basis" className="reveal">
            What This Comparison Is Based On
          </h2>
          <div className="richtext">
            <p className="speakable">
              This comparison rests on one source: our October 2026 Rochester
              seed research, which tracked which mold removal companies ranked
              in search results across Rochester metro towns. It covers eight
              companies. The company domains in that research were carried
              over from the seed data and were not freshly re-checked, so
              treat them as the research recorded them.
            </p>
            <p>
              Two honesty notes apply to everything below. First, ranking in
              a town's search results is a measure of visibility, not of
              quality. A company can rank first in a town and still be the
              wrong choice for your job, and a company that does not rank in
              your town may still do good work there. Second, our research
              did not collect prices, ratings, reviews, or service details
              for these companies, so this page makes no claims about any of
              those. Where the research is silent, the comparison is made by
              type (national chain versus local specialist) instead of
              inventing company-specific facts.
            </p>
            <p>
              For context on demand, the metro core keyword "mold removal
              Rochester" measured 720 searches a month in that same research
              period (SBMM, October 24, 2026). Town-level search volume was
              not available, so no town-level numbers appear on this page.
            </p>
          </div>
        </div>
      </section>

      {/* The three types */}
      <section className="block alt" aria-labelledby="three-types">
        <div className="wrap">
          <span className="eyebrow reveal">The landscape</span>
          <h2 id="three-types" className="reveal">
            Three Types of Mold Removal Company
          </h2>
          <div className="richtext">
            <p>
              Every company in our research falls into one of three types,
              and the type shapes what you should check before hiring.
            </p>
            <h3>National chains</h3>
            <p>
              Large brands with locations or franchises across the country.
              Six of the eight companies in our research are national: SERVPRO,
              Roto-Rooter, PuroClean, ServiceMaster Restore, Paul Davis
              Restoration, and Rainbow Restoration. A national name tells you
              the brand is big. It does not tell you who will actually do the
              work in your home, because much of the work is done by a local
              franchise or crew operating under that brand.
            </p>
            <h3>Local specialists</h3>
            <p>
              Companies based in the Rochester area that serve the metro and
              its towns. Two of the eight are local: Rock Emergency and
              Action 1 Restoration. A local name tells you the company is
              based nearby. It does not tell you its methods, its scope, or
              whether it fixes moisture sources, so the same written-scope
              questions apply.
            </p>
            <h3>Mold-only specialists</h3>
            <p>
              Companies that focus on mold rather than treating it as one
              job among many (water damage, fire damage, general
              restoration). MoldMelt is this type: certified mold remediation
              specialists whose work is mold inspection, testing, and
              remediation, including attic, basement, crawl space, and black
              mold jobs, with 24/7 response for emergencies. The specialist
              claim is about focus, and it still has to be proven job by job
              with a written scope and verification, like any other company.
            </p>
          </div>
        </div>
      </section>

      {/* The eight companies */}
      <section className="block" aria-labelledby="eight-companies">
        <div className="wrap">
          <span className="eyebrow reveal">The eight companies</span>
          <h2 id="eight-companies" className="reveal">
            The Eight Companies in Our Rochester Research
          </h2>
          <div className="richtext">
            <p>
              The towns listed for each company are the seed towns where that
              company ranked in our October 2026 research. Ranking in a town
              means the company was visible in that town's search results, not
              that it has an office there.
            </p>
            <ul>
              <li>
                <strong>SERVPRO</strong> (servpro.com): national, and the
                number one company in this research. It ranked in nearly every
                Rochester town we tracked. It is the company to beat.
              </li>
              <li>
                <strong>Roto-Rooter</strong> (rotorooter.com): national. It
                ranked in 6 seed towns: Irondequoit, Pittsford, Fairport,
                Brockport, Canandaigua, and Macedon.
              </li>
              <li>
                <strong>Rock Emergency</strong> (rockemergency.com):
                Rochester local. It ranked in 6 seed towns: Greece, Henrietta,
                Gates, Mendon, Fairport, and Victor.
              </li>
              <li>
                <strong>PuroClean</strong> (puroclean.com): national. It
                ranked in 5 seed towns: Brighton, Chili, Hamlin, Hilton, and
                Clarkson.
              </li>
              <li>
                <strong>ServiceMaster Restore</strong>{" "}
                (servicemasterrestore.com): national. It ranked in 3 seed
                towns: Ogden, Sweden, and Riga.
              </li>
              <li>
                <strong>Paul Davis Restoration of Greater Rochester</strong>{" "}
                (greater-rochester.pauldavis.com): a national brand operating
                as a Rochester franchise. It had a town-specific page live in
                Brighton.
              </li>
              <li>
                <strong>Action 1 Restoration</strong>{" "}
                (action1restoration.net): local. It ranked in Irondequoit and
                Henrietta.
              </li>
              <li>
                <strong>Rainbow Restoration</strong> (rainbowrestores.com):
                national. It ranked in Brighton and Riga.
              </li>
            </ul>
            <p>
              Four more names also appeared in the seed research but were not
              among the top eight: 911 Restoration, 1-800 Water Damage,
              Rochester Restoration, and Mold Inspection and Test. They are
              listed here only because the research recorded them, and this
              page makes no further claims about them.
            </p>
          </div>
        </div>
      </section>

      {/* SERVPRO: the company to beat */}
      <section className="block alt" aria-labelledby="servpro">
        <div className="wrap">
          <span className="eyebrow reveal">The benchmark</span>
          <h2 id="servpro" className="reveal">
            SERVPRO: The National Player to Beat
          </h2>
          <div className="richtext">
            <p>
              SERVPRO is the company to beat in Rochester, and the reason is
              simple: visibility. In our research it ranked in nearly every
              Rochester town, more than any other company on the list. When a
              homeowner in almost any town around Rochester searches for mold
              removal, SERVPRO is the name they are most likely to see first.
            </p>
            <p>
              That visibility is the benchmark, and it is also the limit of
              what our research says about SERVPRO. It says nothing about
              SERVPRO's prices, reviews, quality of work, or service in any
              particular town, and this page claims none of those things. A
              homeowner choosing between SERVPRO and anyone else should ask
              the same questions of both: a written scope, containment, a
              moisture fix, a fixed written quote, and verification after the
              work. The brand on the van does not answer any of those
              questions.
            </p>
          </div>
        </div>
      </section>

      {/* National vs local: what the type does and does not tell you */}
      <section className="block" aria-labelledby="type-limits">
        <div className="wrap">
          <span className="eyebrow reveal">Reading the list honestly</span>
          <h2 id="type-limits" className="reveal">
            What the Type Tells You, and What It Does Not
          </h2>
          <div className="richtext">
            <p>
              It is tempting to read a comparison like this as a ranking, with
              the biggest name on top. Our research does not support that
              reading, so this page does not offer one. Here is what each
              label actually establishes.
            </p>
            <ul>
              <li>
                <strong>National chain:</strong> the brand operates at
                national scale. It does not establish who does the work in
                your town, what methods they use, or what they charge.
              </li>
              <li>
                <strong>Local company:</strong> the company is based in the
                Rochester area. It does not establish its methods, its scope,
                or whether it fixes moisture sources.
              </li>
              <li>
                <strong>Ranks in a town:</strong> the company was visible in
                that town's search results in October 2026. It does not
                establish that the company has an office in the town, serves
                the town, or does good work there.
              </li>
              <li>
                <strong>Franchise:</strong> a national brand operating through
                a local franchise, as with Paul Davis Restoration of Greater
                Rochester. The brand name and the crew doing the work are not
                the same thing, so judge the crew, not the logo.
              </li>
            </ul>
            <p>
              The practical upshot: use this list to know who is visible in
              your town, then evaluate the companies on it with the same
              questions you would ask any contractor. Type is a starting
              point for your shortlist, not a verdict.
            </p>
          </div>
        </div>
      </section>

      {/* MoldMelt's model */}
      <section className="block alt" aria-labelledby="moldmelt-model">
        <div className="wrap">
          <span className="eyebrow reveal">Our model</span>
          <h2 id="moldmelt-model" className="reveal">
            MoldMelt's Model: A Mold-Only Specialist
          </h2>
          <div className="richtext">
            <p>
              MoldMelt is a mold-only specialist, not a general restoration
              company that also does mold. The model, as published elsewhere
              on this site, is:
            </p>
            <ul>
              <li>
                <strong>Certified mold remediation specialists</strong> whose
                work is mold inspection, testing, and remediation.
              </li>
              <li>
                <strong>Free inspection</strong> that ends with a fixed
                written quote. The number does not move once work starts.
              </li>
              <li>
                <strong>Published price ranges</strong> on every service page,
                so homeowners can budget before anyone visits.
              </li>
              <li>
                <strong>Moisture-cause fixes</strong> alongside the mold
                removal, because mold returns wherever the moisture does.
              </li>
              <li>
                <strong>Photo documentation</strong> of every job.
              </li>
              <li>
                <strong>24/7 response</strong> for mold emergencies.
              </li>
            </ul>
            <p>
              That is what MoldMelt promises. Whether it delivers is judged
              the same way as any other company on this page: by the written
              scope, the containment, the moisture fix, the fixed quote, and
              verification after the work. Our{" "}
              <Link href="/guides/proper-scope/">
                proper scope-of-work guide
              </Link>{" "}
              explains what that job should include, so you can hold any
              company to it, including us.
            </p>
          </div>
        </div>
      </section>

      {/* How to choose */}
      <section className="block" aria-labelledby="how-to-choose">
        <div className="wrap">
          <span className="eyebrow reveal">The decision</span>
          <h2 id="how-to-choose" className="reveal">
            How a Homeowner Should Choose
          </h2>
          <div className="richtext">
            <p>
              Start with the companies visible in your town, from the list
              above or from your own search, then narrow the list with
              questions that any company should be able to answer in writing
              before you sign.
            </p>
            <ul>
              <li>
                <strong>Written scope:</strong> exactly what will be removed,
                cleaned, or replaced, and what will not be touched.
              </li>
              <li>
                <strong>Containment:</strong> how the work area will be sealed
                off so spores do not spread through the house.
              </li>
              <li>
                <strong>Moisture fix:</strong> how the leak, damp, or humidity
                feeding the mold will be fixed, not just the mold itself.
              </li>
              <li>
                <strong>Fixed written quote:</strong> one number in writing
                before work starts, not an estimate that moves.
              </li>
              <li>
                <strong>Verification:</strong> how the work will be checked
                when it is done, and what happens if it fails the check.
              </li>
              <li>
                <strong>Who does the work:</strong> whether the crew is the
                company's own, a franchise crew, or subcontractors, and who is
                responsible if something goes wrong.
              </li>
            </ul>
            <p>
              If a company cannot answer those questions in writing, keep
              looking, whatever its size or brand. If two companies answer
              them equally well, the deciding factors are practical ones you
              can verify yourself: response time, a clear written quote, and
              whether the inspector explains the moisture cause in plain
              language you understand.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Comparing Mold Removal Companies: Quick Answers" />

      <CtaBand
        title="Comparing companies? Start with a free inspection."
        sub="We'll tell you exactly what's there and what it takes to fix it, in writing, with a fixed quote. No scare tactics, no obligation."
      />
    </>
  );
}
