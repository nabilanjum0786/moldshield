import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mold Remediation Licensing by State: Who Requires a License | ${siteConfig.brandName}`,
  description:
    "Which states require a mold remediation license — Texas, Florida, Louisiana, New York verified, plus where Ohio and Maryland stand — and how to verify any contractor.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/state-licensing/` },
};

const FAQS = [
  {
    question: "Is mold remediation licensed in my state?",
    answer:
      "Only a few states license mold work specifically. Verified: Texas, Florida, Louisiana, and New York all require state licenses. Ohio and Maryland currently have no dedicated state mold license. If your state isn't on this page, we haven't verified it yet — we won't guess. Check your state labor or consumer-protection agency directly.",
  },
  {
    question: "What's the difference between a mold license and a certification?",
    answer:
      "A license is issued by a state government and is legally required to do the work in that state. A certification (like IICRC mold remediation certification) is issued by an industry body and proves training — valuable everywhere, but not a legal requirement. In states with no license, certifications and insurance are your main quality signals.",
  },
  {
    question: "Can the same company inspect and remediate my mold?",
    answer:
      "In Texas and New York, no — the law requires the assessor and the remediator to be separate, so the party diagnosing the problem isn't the one profiting from fixing it. Everywhere else it's legal, but it's still a conflict of interest. For real-estate transactions, use an independent assessor regardless of state.",
  },
  {
    question: "How do I check a mold contractor's license?",
    answer:
      "Use your state's official license lookup portal — never the contractor's own website. Texas: TDLR License Search. Florida: DBPR license lookup. New York: NYSDOL licensed mold contractor search. Louisiana: LSLBC license verification. Confirm the license is active, matches the company name on your contract, and covers the work you're hiring for.",
  },
  {
    question: "If my state has no mold license, how do I know a contractor is qualified?",
    answer:
      "In states with no dedicated mold license — Ohio is one — certifications, insurance, and a written scope are your quality signals. Look for industry certification such as IICRC mold remediation certification, general liability insurance, a written scope of work with a fixed price, and post-remediation clearance testing by an independent party. A contractor who hands you all four without being asked is showing you how they operate.",
  },
  {
    question: "Does a mold license in one state work in another?",
    answer:
      "No — a license is issued by one state and applies to work in that state. If the job is in Texas, the contractor needs the Texas license; a Florida license does not cover it. Before hiring, confirm the contractor is licensed (or, where no license exists, properly certified and insured) in the state where the work will actually happen, and verify it on that state's official lookup portal.",
  },
  {
    question: "What should I do if a contractor can't show a license or insurance?",
    answer:
      "Do not hire them. In a licensed state, working without the required license is illegal — and in any state, a contractor who cannot produce a certificate of insurance is asking you to carry their risk. Ask for the license number and the insurance certificate, verify the license on the state regulator's own lookup, and move on to a contractor who hands both over without a fuss.",
  },
];

export default function StateLicensingPage() {
  const url = `${siteConfig.siteUrl}/guides/state-licensing/`;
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
          { name: "State Mold Licensing" },
        ]}
      />
      <HubHero
        h1="Mold Licensing, State by State"
        answer="Only a handful of states license mold work specifically — and in most states, anyone with a van can call themselves a mold remediator. Every row below is verified against a source. States we haven't verified stay off this page rather than risk a wrong claim."
      />

      <section className="block" aria-labelledby="table">
        <div className="wrap">
          <span className="eyebrow reveal">Verified rows only</span>
          <h2 id="table" className="reveal">
            Which States Require a Mold License?
          </h2>
          <div className="richtext">
            <figure>
              <figcaption>
                Verified as of October 2026. Laws change — confirm with the
                regulator before hiring.
              </figcaption>
              <table>
                <thead>
                  <tr>
                    <th>State</th>
                    <th>State mold license required?</th>
                    <th>Regulator</th>
                    <th>Key detail</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Texas</strong>
                    </td>
                    <td>Yes</td>
                    <td>
                      Texas Dept. of Licensing and Regulation (TDLR) — Texas
                      Mold Assessment and Remediation Rules (TMARR)
                    </td>
                    <td>
                      Separate licenses for assessment and remediation;
                      licensing generally applies at 25+ contiguous sq ft. The
                      same company may not assess and remediate the same
                      project. Verify at TDLR License Search. (
                      <a
                        href="https://www.texasattorneygeneral.gov/consumer-protection/home-real-estate-and-travel/mold-remediation"
                        rel="noopener noreferrer"
                      >
                        Texas AG: Mold Remediation
                      </a>
                      ;{" "}
                      <a
                        href="https://www.restoreadvisor.com/mold-remediation/dallas"
                        rel="noopener noreferrer"
                      >
                        TMARR threshold detail
                      </a>
                      )
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Florida</strong>
                    </td>
                    <td>Yes</td>
                    <td>
                      Dept. of Business and Professional Regulation (DBPR) —
                      Florida Statutes Ch. 468, Part XVI
                    </td>
                    <td>
                      Separate Mold Assessor and Mold Remediator licenses;
                      applies to work over 10 sq ft. Unlicensed practice is
                      enforceable since 2011. (
                      <a
                        href="https://www.csklegal.com/newsroom/publications/florida-legislature-cracks-down-on-unlicensed-practice-of-mold-assessors-and-mold-remediators"
                        rel="noopener noreferrer"
                      >
                        Cole, Scott &amp; Kissane: FL mold licensure
                      </a>
                      )
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Louisiana</strong>
                    </td>
                    <td>Yes</td>
                    <td>
                      Louisiana State Licensing Board for Contractors (LSLBC)
                    </td>
                    <td>
                      Mold remediation contractor license required when the
                      project value exceeds $7,500; qualifying party needs 24
                      hours of board-approved training. (
                      <a
                        href="https://www.moldcareer.com/resources/state-mold-legislation/louisiana/"
                        rel="noopener noreferrer"
                      >
                        MICRO: Louisiana requirements
                      </a>
                      ;{" "}
                      <a
                        href="https://lslbc.gov/faq/"
                        rel="noopener noreferrer"
                      >
                        LSLBC FAQ
                      </a>
                      )
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>New York</strong>
                    </td>
                    <td>Yes</td>
                    <td>
                      NY Dept. of Labor (NYSDOL) — Article 32 of the Labor Law
                    </td>
                    <td>
                      Mold Assessor, Mold Remediation Contractor, and Mold
                      Abatement Worker licenses; applies to areas over 10 sq
                      ft. Strict separation between the assessing and
                      remediating companies. (
                      <a
                        href="https://legalclarity.org/new-york-state-mold-law-article-32-compliance-guide/"
                        rel="noopener noreferrer"
                      >
                        LegalClarity: NY Article 32 guide
                      </a>
                      )
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Maryland</strong>
                    </td>
                    <td>
                      No — not currently
                    </td>
                    <td>
                      Maryland Home Improvement Commission (MHIC) — general
                      home-improvement licensing
                    </td>
                    <td>
                      Maryland passed a Mold Remediation Services Act in 2008,
                      but that subtitle was terminated on July 1, 2019 — no
                      additional mold license is required beyond MHIC
                      licensing, per the Commission's own FAQ. (
                      <a
                        href="https://www.dllr.state.md.us/license/mhic/mhicfaqlic.shtml"
                        rel="noopener noreferrer"
                      >
                        MHIC Licensing FAQ
                      </a>
                      )
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Ohio</strong> (our launch state)
                    </td>
                    <td>No dedicated state mold license</td>
                    <td>—</td>
                    <td>
                      Ohio has no dedicated state mold remediation license;
                      remediation and containment work alone is not state-licensed
                      (structural or contracting work may need a contractor
                      license). In Ohio, certifications, insurance, and a
                      written scope are your quality signals. (
                      <a
                        href="https://iriedu.com/mold-removal-license-requirements/mold-removal-license-requirements-ohio-oh.html"
                        rel="noopener noreferrer"
                      >
                        Ohio license requirements overview
                      </a>
                      )
                    </td>
                  </tr>
                </tbody>
              </table>
            </figure>
            <p>
              <strong>Not listed?</strong> We have not verified your state yet,
              and we refuse to guess. The row above is the full verified list as
              of October 2026 — more states will be added only after
              verification against an official source.
            </p>
          </div>
        </div>
      </section>

      <section className="block alt" aria-labelledby="verify">
        <div className="wrap">
          <span className="eyebrow reveal">The checklist</span>
          <h2 id="verify" className="reveal">
            How to Verify Any Mold Contractor
          </h2>
          <div className="richtext">
            <p>
              In states with no license, and even in states with one, run every
              contractor through this list before you sign:
            </p>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Check the license on the official portal.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Use the state regulator's own lookup (links above), not the
                    contractor's website. Confirm it's active, matches the
                    company name on your contract, and covers the work you're
                    hiring for.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Confirm insurance.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    General liability at minimum; in Florida, assessors must
                    also carry errors-and-omissions coverage. Ask for the
                    certificate — real companies hand it over.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Separate diagnosis from repair.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Required by law in Texas and New York; wise everywhere
                    else. A company that diagnoses the problem shouldn't be the
                    only voice deciding how much repair you need — especially
                    for real-estate transactions, use an independent assessor.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  4
                </span>
                <div>
                  <strong>Demand a written scope.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Areas to be worked on, materials to be removed or cleaned,
                    method per area, timeline, price. Hold them to our{" "}
                    <Link href="/guides/proper-scope/">
                      proper scope-of-work template
                    </Link>{" "}
                    — anyone who won't put it in writing is telling you
                    something.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  5
                </span>
                <div>
                  <strong>Require independent clearance.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Post-remediation verification by someone other than the
                    crew that did the work: visual check, moisture readings, and
                    spore counts against an outdoor baseline, in writing.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  6
                </span>
                <div>
                  <strong>Watch for the red flags.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    "Free inspection" that ends in a same-day remediation quote
                    (illegal in Texas), quotes with no written scope, pressure
                    to sign today, and prices far below everyone else's — Home
                    Advisor's 2026 data puts typical remediation at{" "}
                    <a
                      href="https://www.homeadvisor.com/cost/environmental-safety/remove-mold-and-toxic-materials/"
                      rel="noopener noreferrer"
                    >
                      $1,223–$3,757 nationally
                    </a>
                    .
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Vocabulary */}
      <section className="block alt" aria-labelledby="vocabulary">
        <div className="wrap">
          <span className="eyebrow reveal">The vocabulary</span>
          <h2 id="vocabulary" className="reveal">
            License, Certification, and Registration Are Not the Same Thing
          </h2>
          <div className="richtext">
            <p>
              Contractors use three words that sound interchangeable and are
              not. Mixing them up is how homeowners hire the wrong company
              with confidence, so here is the distinction that matters.
            </p>
            <ul>
              <li>
                <strong>A license is issued by a state government</strong>{" "}
                and is legally required to do the work in that state. Texas,
                Florida, Louisiana, and New York license mold work — in
                those states, doing the work without the license is not a
                paperwork gap, it is unlicensed practice. A license can be
                checked on the regulator's own lookup portal, and it can be
                suspended or revoked.
              </li>
              <li>
                <strong>A certification is issued by an industry body</strong>{" "}
                and proves training. IICRC mold remediation certification is
                the one you will see most often. It is valuable everywhere,
                but it is not a legal requirement — a certified contractor in
                a licensed state still needs the state license, and an
                uncertified contractor in an unlicensed state is still
                legally allowed to work. Certification answers "were they
                trained," not "are they allowed."
              </li>
              <li>
                <strong>A registration or business license is not a mold
                credential at all.</strong> In Ohio, for example, structural
                or contracting work may need a contractor license, and any
                business needs its ordinary business registrations — but
                remediation and containment work alone is not state-licensed.
                A contractor who shows you a business license and calls it a
                mold license is either confused or hoping you are.
              </li>
            </ul>
            <p>
              When you vet a contractor, ask for each credential by its real
              name: the state mold license where one exists, the industry
              certification, and the insurance certificate. A professional
              answers all three without hesitation.
            </p>
          </div>
        </div>
      </section>

      {/* What licensed states have in common */}
      <section className="block" aria-labelledby="common-threads">
        <div className="wrap">
          <span className="eyebrow reveal">The pattern</span>
          <h2 id="common-threads" className="reveal">
            What the Four Licensed States Have in Common
          </h2>
          <div className="richtext">
            <p>
              Texas, Florida, Louisiana, and New York arrived at licensing
              from different directions, but their rules share the same
              three ideas — and those ideas are worth borrowing even if your
              state has no license at all.
            </p>
            <h3>Separation of diagnosis and repair</h3>
            <p>
              Texas and New York both require the assessor and the remediator
              to be separate — the party diagnosing the problem may not be
              the one profiting from fixing it. Florida issues separate Mold
              Assessor and Mold Remediator licenses for the same reason. The
              principle is simple: whoever finds the mold should not be the
              only voice deciding how much repair you need. In states with no
              license, you can still insist on this separation yourself, and
              for real-estate transactions you should.
            </p>
            <h3>A size threshold</h3>
            <p>
              Licensing generally applies at 25+ contiguous square feet in
              Texas, and to work over 10 square feet in Florida and New York.
              Below those thresholds, the law treats the job as small enough
              for a homeowner to handle — which lines up with the widely
              cited EPA guideline that draws the homeowner-versus-professional
              line around 10 square feet. Size is the trigger in every system.
            </p>
            <h3>A written plan before work starts</h3>
            <p>
              In Texas the written protocol is a legal requirement under
              TMARR; everywhere else it is just how professionals operate.
              The plan names the areas to be worked on, the materials to be
              removed or cleaned, the method per area, and a fixed price.
              Licensing or not, a contractor who will not put the plan in
              writing is telling you something. Our{" "}
              <Link href="/guides/proper-scope/">
                proper scope-of-work guide
              </Link>{" "}
              lists the ten items that plan should contain.
            </p>
          </div>
        </div>
      </section>

      {/* What no license means */}
      <section className="block alt" aria-labelledby="no-license">
        <div className="wrap">
          <span className="eyebrow reveal">Ohio and Maryland</span>
          <h2 id="no-license" className="reveal">
            What "No License" Really Means in Ohio and Maryland
          </h2>
          <div className="richtext">
            <p>
              "No dedicated state mold license" does not mean "no rules." It
              means the state has chosen not to license mold work
              specifically — and the responsibility for vetting the
              contractor shifts entirely onto you.
            </p>
            <p>
              In Ohio, our launch state, there is no dedicated state mold
              remediation license; remediation and containment work alone is
              not state-licensed, though structural or contracting work may
              need a contractor license. That makes three things your quality
              signals: certifications, insurance, and a written scope. Look
              for IICRC mold remediation certification or a comparable
              industry credential, general liability insurance with a
              certificate you can hold in your hand, and a written scope of
              work with a fixed price and post-remediation verification. A
              contractor who hands you all three without being asked is
              showing you how they operate; a contractor who has none of the
              three is showing you something else.
            </p>
            <p>
              Maryland is the cautionary tale in the other direction. The
              state passed a Mold Remediation Services Act in 2008, but that
              subtitle was terminated on July 1, 2019 — so no additional mold
              license is required beyond Maryland Home Improvement Commission
              (MHIC) licensing, per the Commission's own FAQ. A Maryland
              contractor who claims a state mold license is describing a law
              that no longer exists; what they should be showing you is MHIC
              licensing, insurance, and a written scope.
            </p>
            <p>
              The practical upshot for both states: the absence of a license
              does not lower the standard, it raises the burden on you to
              check the things a license would have checked for you. Run
              every contractor through the verification checklist below
              before you sign anything.
            </p>
          </div>
        </div>
      </section>

      {/* Reading a lookup result */}
      <section className="block" aria-labelledby="reading-lookup">
        <div className="wrap">
          <span className="eyebrow reveal">The check itself</span>
          <h2 id="reading-lookup" className="reveal">
            How to Read a License Lookup Result
          </h2>
          <div className="richtext">
            <p>
              Finding a name on a lookup portal is not the same as verifying
              a license. A lookup result has four fields that matter, and all
              four have to check out.
            </p>
            <ul>
              <li>
                <strong>Status: active.</strong> A license that is expired,
                suspended, or revoked is not a license. Check the status on
                the day you hire, not the day the contractor printed their
                brochure.
              </li>
              <li>
                <strong>Name match.</strong> The license must match the
                company name on your contract — not a similarly named
                company, not the owner's personal name when the contract is
                with a company, and not a license borrowed from a different
                business.
              </li>
              <li>
                <strong>License type.</strong> In Texas and Florida, the
                assessor license and the remediator license are different
                credentials. A company holding only an assessor license may
                not remediate your job, and a remediator may not assess it.
                In New York there are three: Mold Assessor, Mold Remediation
                Contractor, and Mold Abatement Worker. Confirm the license
                covers the work you are hiring for.
              </li>
              <li>
                <strong>Scope and dates.</strong> Note what the license
                covers and when it expires. A license that expires
                mid-project is a problem you want to catch before work
                starts, not after.
              </li>
            </ul>
            <p>
              Always use the regulator's own portal — Texas TDLR License
              Search, Florida DBPR license lookup, New York NYSDOL licensed
              mold contractor search, Louisiana LSLBC license verification —
              never the contractor's own website. A screenshot on a sales
              page proves nothing; a live result on the regulator's site
              proves everything.
            </p>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="block alt" aria-labelledby="insurance">
        <div className="wrap">
          <span className="eyebrow reveal">The other credential</span>
          <h2 id="insurance" className="reveal">
            Insurance: The Credential That Protects You, Not Them
          </h2>
          <div className="richtext">
            <p>
              A license says the state allows the contractor to work. Insurance
              says you are protected if the work goes wrong. They answer
              different questions, and you need both.
            </p>
            <ul>
              <li>
                <strong>General liability, at minimum.</strong> This covers
                damage to your property during the job — a containment
                failure, a damaged floor, a leak made worse. Ask for the
                certificate and check that the policy is current and in the
                company name on your contract.
              </li>
              <li>
                <strong>Errors-and-omissions coverage where it applies.</strong>{" "}
                In Florida, assessors must also carry errors-and-omissions
                coverage, because an assessor's mistake is a wrong diagnosis,
                not a broken pipe. If your state requires it for any role,
                confirm it is in place.
              </li>
              <li>
                <strong>Workers' compensation.</strong> Remediation crews
                work in contained spaces with heavy materials. If a worker is
                injured in your home and the company carries no coverage, the
                liability conversation gets uncomfortable fast. Ask.
              </li>
            </ul>
            <p>
              Real companies hand over certificates without a fuss. A
              contractor who stalls, shows you an expired certificate, or
              tells you insurance is unnecessary is giving you the most
              useful information of the whole hiring process — before you have
              spent anything.
            </p>
          </div>
        </div>
      </section>

      {/* Cross-state work */}
      <section className="block" aria-labelledby="cross-state">
        <div className="wrap">
          <span className="eyebrow reveal">Edge cases</span>
          <h2 id="cross-state" className="reveal">
            When the Job Crosses a State Line
          </h2>
          <div className="richtext">
            <p>
              A license is issued by one state and applies to work in that
              state. If the job is in Texas, the contractor needs the Texas
              license; a Florida license does not cover it. That matters
              more often than people expect: storm work, portfolio owners
              with buildings in two states, and contractors who advertise
              across a state line.
            </p>
            <p>
              Before hiring for work in a licensed state, confirm the
              contractor is licensed in the state where the work will
              actually happen — on that state's official lookup portal, not
              on the contractor's website. And remember that the separation
              rule travels with the job: in Texas and New York, the assessor
              and the remediator must be separate companies on the same
              project, whichever state the contractor's office sits in.
            </p>
            <p>
              <strong>Not listed?</strong> We have not verified your state
              yet, and we refuse to guess. The table at the top of this page
              is the full verified list as of October 2026 — more states
              will be added only after verification against an official
              source. Until your state is verified here, check your state
              labor or consumer-protection agency directly.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Licensing: Quick Answers" />

      <CtaBand
        title="Licensed, insured, and documented — or it doesn't happen"
        sub="That's how we operate in every state we serve. Free inspection, written scope, independent clearance. Check our work against this page."
      />
    </>
  );
}
