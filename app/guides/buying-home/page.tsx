import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Buying a Home with Mold: Disclosure Rules and Negotiation Guide | ${siteConfig.brandName}`,
  description:
    "How mold disclosure works when buying a home (including Ohio's disclosure form), what to do when an inspection finds mold, and how to negotiate remediation before closing.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/buying-home/` },
};

const FAQS = [
  {
    question: "Do sellers have to disclose mold when selling a house?",
    answer:
      "In Ohio, yes — the Residential Property Disclosure Form specifically asks whether the property has ever been inspected for mold by a qualified inspector, and requires details of any inspection report and remediation. Sellers must disclose known defects in writing. In other states, rules vary: some forms ask about mold directly, others rely on general defect disclosure. Check your state's disclosure form — never assume.",
  },
  {
    question: "Should I buy a house with mold?",
    answer:
      "Mold itself is fixable — buyers walk from mold they find, not mold that's handled properly. What matters is: the moisture source is identified, the remediation scope is written and priced by a qualified professional, and post-remediation clearance testing confirms it's resolved. Walk away if the seller won't document any of that.",
  },
  {
    question: "Who pays for mold remediation when buying a home?",
    answer:
      "It's negotiable. Common outcomes: the seller completes remediation before closing (with documentation and clearance testing), the seller credits you at closing to handle it yourself, or the price is reduced to reflect the cost. Get a written scope and fixed quote first — negotiating without a real number is guessing.",
  },
  {
    question: "What is post-remediation clearance testing?",
    answer:
      "After remediation, an independent party verifies the work: visual inspection, moisture readings back in normal range, and air or surface samples comparing indoor spore counts to an outdoor baseline. For a real-estate transaction, the clearance report is the document that proves the job was done — lenders and insurers may ask for it.",
  },
  {
    question: "What should I look for on a walk-through before I even make an offer?",
    answer:
      "Use your nose and your eyes: a musty smell in the basement, attic, or closets; staining or bubbling paint around windows and ceilings; soft or swollen baseboards; condensation on windows; and bath fans that don't hold a tissue to the grille. None of these prove a mold problem — but any of them is a reason to ask the seller about past water issues and to make sure your inspector checks the moisture in those spots.",
  },
  {
    question: "Can mold in a house affect my mortgage or insurance?",
    answer:
      "It can affect the transaction. Lenders and insurers may ask for a post-remediation clearance report before they will proceed, because it is the document that proves the job was done. An unresolved mold flag can also delay closing while the scope and cost are worked out. That is another reason to get a written remediation scope and clearance report early — they keep the deal moving.",
  },
  {
    question: "How do I know the remediation was actually done properly?",
    answer:
      "Ask for the paper trail: the original inspection report, the written remediation scope with a fixed price, the invoices, and the independent clearance report — visual inspection, moisture readings back in normal range, and spore counts compared against an outdoor baseline. A seller who hands you that file has proven the job; a seller who says 'we handled it' with no documents has not.",
  },
];

export default function BuyingHomePage() {
  const url = `${siteConfig.siteUrl}/guides/buying-home/`;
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
          { name: "Buying a Home with Mold" },
        ]}
      />
      <HubHero
        h1="Buying a Home with Mold"
        answer="Mold on an inspection report doesn't have to kill the deal — undocumented mold does. This guide covers how mold disclosure works (verified for Ohio below), what to demand when an inspection finds mold, and how to negotiate so the problem is actually solved before you close. Educational guidance, not legal advice."
      />

      {/* Ohio disclosure — VERIFIED */}
      <section className="block" aria-labelledby="ohio-disclosure">
        <div className="wrap">
          <span className="eyebrow reveal">Verified: Ohio</span>
          <h2 id="ohio-disclosure" className="reveal">
            Ohio's Mold Disclosure Rule
          </h2>
          <div className="richtext">
            <p>
              Ohio's Residential Property Disclosure Law (ORC Section 5302.30)
              requires sellers of residential property to disclose known
              defects in writing on the state's disclosure form. The form asks
              specifically about water intrusion — previous or current water
              leakage, accumulation, excess moisture, or defects below grade —
              and it asks this question directly:
            </p>
            <blockquote className="speakable">
              "Have you ever had the property inspected for mold by a qualified
              inspector?" — with a follow-up requiring details of the
              inspection report and any remediation undertaken.
            </blockquote>
            <p>
              If the seller answers yes, they must describe what was found and
              what was done about it. If they answer no but you later discover
              they knew about a mold problem, that false answer is where legal
              liability lives — buyers are protected because disclosure is in
              writing, and sellers are protected once they've disclosed. (
              <a
                href="https://www.lisasiskoteam.com/blog/ohio-residential-property-disclosure-form-guide"
                rel="noopener noreferrer"
              >
                Ohio Residential Property Disclosure Form guide
              </a>
              )
            </p>
            <p>
              <strong>What this means for Ohio buyers:</strong> read the
              disclosure form line by line, especially the water-intrusion and
              mold-inspection questions. Ask for copies of any inspection
              reports and remediation invoices the seller references. A
              documented, remediated problem with a clearance report is a
              selling point; an undocumented one is a risk you price in.
            </p>
          </div>
        </div>
      </section>

      {/* Other states */}
      <section className="block alt" aria-labelledby="other-states">
        <div className="wrap">
          <span className="eyebrow reveal">Other states</span>
          <h2 id="other-states" className="reveal">
            Disclosure Rules Vary by State — Check Yours
          </h2>
          <div className="richtext">
            <p>
              We verified Ohio because it's our launch state. For other states,
              we won't guess: mold disclosure requirements differ — some states
              have mold-specific questions on their disclosure forms, others
              rely on general "known material defect" language, and the
              lookback periods and exemptions vary too.
            </p>
            <ul>
              <li>
                <strong>Get your state's actual disclosure form</strong> and
                read every water, moisture, and environmental question before
                you make an offer.
              </li>
              <li>
                <strong>"As-is" doesn't mean "undisclosed."</strong> Even in
                as-is sales, sellers generally can't lie about known defects.
              </li>
              <li>
                <strong>Ask your agent or a local real-estate attorney</strong>{" "}
                how mold is treated in your state — this guide is educational,
                not legal advice.
              </li>
            </ul>
            <p>
              <strong>Pending verification:</strong> we are researching mold
              disclosure rules state by state and will publish verified
              summaries here as each is confirmed. Anything not yet verified
              stays off this page.
            </p>
          </div>
        </div>
      </section>

      {/* When inspection finds mold */}
      <section className="block" aria-labelledby="found-mold">
        <div className="wrap">
          <span className="eyebrow reveal">The playbook</span>
          <h2 id="found-mold" className="reveal">
            When the Inspection Finds Mold
          </h2>
          <div className="richtext">
            <p>
              An inspector finds mold. Don't panic, don't ignore it — run this
              sequence:
            </p>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Get specifics, not vibes.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Where exactly? How extensive? What's the moisture source
                    feeding it? Ask the inspector to document locations with
                    photos and moisture readings. If testing was done, get the
                    lab report — not just "mold was found."
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Get a written remediation scope.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    A qualified remediator scopes the job in writing: areas to
                    be worked on, materials to be removed or cleaned, method
                    per area, and a fixed price. See our{" "}
                    <Link href="/guides/proper-scope/">
                      proper scope-of-work guide
                    </Link>{" "}
                    for what that document must include. You can't negotiate
                    without a real number.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Negotiate the fix, not the fear.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Three common outcomes: (a) the seller completes remediation
                    before closing, with documentation and clearance testing;
                    (b) the seller credits you at closing and you manage the
                    job after possession; (c) the price drops by the remediation
                    cost. Option (a) is cleanest — but only with a written scope
                    and independent clearance, not "my cousin handled it."
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  4
                </span>
                <div>
                  <strong>Require third-party clearance.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    After remediation: visual inspection, moisture readings
                    back in normal range, and spore counts compared against an
                    outdoor baseline. Get the clearance report in writing before
                    closing. This document protects your resale disclosure later
                    too.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  5
                </span>
                <div>
                  <strong>Keep every record.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Inspection report, remediation scope, invoices, clearance
                    report. When you sell the home someday, these are the
                    documents that turn "there was mold" into "there was mold,
                    professionally remediated, here's the proof."
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Pre-offer checklist */}
      <section className="block alt" aria-labelledby="preoffer">
        <div className="wrap">
          <span className="eyebrow reveal">Before you offer</span>
          <h2 id="preoffer" className="reveal">
            Your Pre-Offer Mold Checklist
          </h2>
          <div className="richtext">
            <p>
              The cheapest time to learn about mold is before you make an
              offer, when you can still walk away for free. A walk-through is
              not an inspection, and it will not find hidden growth — but it
              will surface the clues that tell you where to look harder.
            </p>
            <h3>Use your nose first</h3>
            <p>
              A musty, earthy smell is the earliest warning system a house
              has. If you can smell mold but cannot see it, it is behind
              something — inside a wall, under a floor, above a ceiling, or
              in the ducts. Walk the basement, the attic access, and every
              closet on an exterior wall, and pay attention to the smell in
              each room separately. A house that smells fine in the living
              room and musty in one bedroom is telling you where the
              moisture is.
            </p>
            <h3>What to look at in every room</h3>
            <ul>
              <li>
                <strong>Ceilings and upper walls</strong> for staining,
                bubbling paint, or sagging — signs of a roof or plumbing
                leak above.
              </li>
              <li>
                <strong>Window sills and frames</strong> for black speckling
                or soft, rotted wood trim, and for condensation on cold
                mornings.
              </li>
              <li>
                <strong>Baseboards and lower wall sections</strong> for
                swelling, discoloration, or a musty smell, especially near
                bathrooms and kitchens.
              </li>
              <li>
                <strong>Under every sink</strong> — open the cabinet, look
                for a damp or swollen cabinet floor, and check the P-trap
                and supply connections with dry hands.
              </li>
              <li>
                <strong>The bath fan:</strong> hold toilet paper to the
                grille while it runs. If it will not hold, the fan is
                undersized or vented wrong — and the bathroom has been
                steaming itself for years.
              </li>
              <li>
                <strong>The basement and attic</strong> for white powdery
                efflorescence on masonry, water lines on foundation walls,
                and any sign of past flooding.
              </li>
            </ul>
            <h3>Questions to ask the seller or agent</h3>
            <p>
              Ask plainly: has there ever been a water leak, flooding, or a
              mold inspection in this house? Has any remediation been done,
              and are there invoices or a clearance report? Where does water
              go in heavy rain — does the basement stay dry? The answers
              matter less than whether they exist: a seller with records is
              a seller who has been maintaining the house. Our{" "}
              <Link href="/guides/room-by-room/">
                room-by-room guide
              </Link>{" "}
              walks through the same hiding spots in more detail, so you
              know what you are looking at on the walk-through.
            </p>
          </div>
        </div>
      </section>

      {/* What a good report contains */}
      <section className="block" aria-labelledby="good-report">
        <div className="wrap">
          <span className="eyebrow reveal">Reading the paperwork</span>
          <h2 id="good-report" className="reveal">
            What a Good Inspection Report Should Contain
          </h2>
          <div className="richtext">
            <p>
              "Mold was found" is not a finding — it is a headline. A useful
              inspection report answers five questions, and if yours does
              not, ask the inspector for the missing pieces before you
              negotiate anything.
            </p>
            <ul>
              <li>
                <strong>Where exactly?</strong> Room by room, with photos.
                "Basement" is not specific enough; "north wall of the
                basement, behind the water heater, roughly 4 feet by 3
                feet" is.
              </li>
              <li>
                <strong>How extensive?</strong> The approximate area
                affected, and whether growth is on the surface or inside
                porous materials. Size decides whether this is a small
                cleanup or a professional remediation — the widely cited EPA
                guideline draws the homeowner line around 10 square feet.
              </li>
              <li>
                <strong>What is the moisture source?</strong> A leak, a
                drainage problem, condensation, a bath fan venting into the
                attic — the report should name the cause, not just the
                growth. Mold without a fixed cause always returns.
              </li>
              <li>
                <strong>What are the moisture readings?</strong> A moisture
                meter survey shows which materials are wet right now, and
                whether the wet area extends beyond the visible growth.
                Readings are the difference between a guess and a scope.
              </li>
              <li>
                <strong>What was tested, if anything?</strong> If samples
                were taken, the lab report should be attached — but remember
                the CDC line: health effects depend on the person's
                sensitivity regardless of mold type, so a lab result does
                not determine how worried you should be. Testing is most
                useful for documentation and finding hidden mold, not for
                diagnosing health risk.
              </li>
            </ul>
            <p>
              Keep the report with the rest of your transaction file. If you
              buy the house, the same document becomes the baseline for your
              own maintenance — and when you sell someday, it is the first
              page of the proof that the problem was handled properly.
            </p>
          </div>
        </div>
      </section>

      {/* Reading the seller's paperwork */}
      <section className="block alt" aria-labelledby="seller-paperwork">
        <div className="wrap">
          <span className="eyebrow reveal">Reading the paperwork</span>
          <h2 id="seller-paperwork" className="reveal">
            Reading the Seller's Paperwork: What Counts as Proof
          </h2>
          <div className="richtext">
            <p>
              When a seller says the mold was already handled, the question
              is never whether to believe them — it is whether the documents
              back them up. A complete file has four pieces, and each one
              answers a different question:
            </p>
            <ul>
              <li>
                <strong>The original inspection report</strong> — what was
                found, where, and how extensive. This tells you whether the
                problem was small or serious.
              </li>
              <li>
                <strong>The written remediation scope</strong> — areas
                worked on, materials removed or cleaned, method per area,
                and a fixed price. This tells you whether the job was a
                real remediation or a spray-and-paint cover-up. Our{" "}
                <Link href="/guides/proper-scope/">
                  proper scope-of-work guide
                </Link>{" "}
                lists the ten items that scope should contain.
              </li>
              <li>
                <strong>The invoices</strong> — who did the work, when, and
                for how much. Invoices tie the scope to a real company on a
                real date.
              </li>
              <li>
                <strong>The clearance report</strong> — independent
                verification after the work: visual inspection, moisture
                readings back in normal range, and spore counts compared
                against an outdoor baseline. This is the document that
                proves the job worked.
              </li>
            </ul>
            <p>
              Missing pieces are not automatic deal-breakers, but they change
              the negotiation. A scope with no clearance report means you
              should price in your own verification. An invoice with no
              scope means you cannot tell what was actually done. No
              documents at all means you are buying an undocumented problem
              — and you should negotiate as if the remediation still needs
              to happen, because as far as anyone can prove, it does.
            </p>
          </div>
        </div>
      </section>

      {/* Negotiating with numbers */}
      <section className="block" aria-labelledby="negotiating-numbers">
        <div className="wrap">
          <span className="eyebrow reveal">The negotiation</span>
          <h2 id="negotiating-numbers" className="reveal">
            Negotiating After Findings: Work With Real Numbers
          </h2>
          <div className="richtext">
            <p>
              The single biggest mistake buyers make after a mold finding is
              negotiating from fear instead of from a quote. Fear has no
              number attached to it, so the buyer asks for a large credit,
              the seller refuses, and the deal stalls. A written scope with
              a fixed price ends that argument for both sides.
            </p>
            <p>
              As a rough anchor, typical residential remediation commonly
              falls in the $1,500–$3,500 range, while basement jobs often
              run $3,000–$10,000+ because of the area and the drying
              involved — and HomeAdvisor's 2026 data puts the national
              typical range at $1,223–$3,757. Your job will be priced on its
              own scope, not on any national average, which is exactly why
              you need a written quote for this house before you ask for
              anything.
            </p>
            <h3>The three outcomes, compared honestly</h3>
            <ul>
              <li>
                <strong>Seller remediates before closing.</strong> Cleanest
                outcome: the problem is solved, documented, and verified
                with clearance testing before you take possession. Insist on
                a written scope and independent clearance — not "my cousin
                handled it" — and make sure the moisture source repair is
                documented too, not just the cleanup.
              </li>
              <li>
                <strong>Seller credits you at closing.</strong> You manage
                the job after possession, with your own vendor and your own
                verification. This works when you want control of the work,
                but price it from the written quote, not from a guess — and
                remember the credit has to cover the scope and the
                clearance, not just the cleaning.
              </li>
              <li>
                <strong>Price reduction.</strong> Functionally similar to a
                credit, but it reduces the purchase price rather than
                handing you cash at closing. Either way, anchor it to the
                real quote.
              </li>
            </ul>
            <p>
              Whichever outcome you choose, get the agreement in writing as
              part of the contract — who does what, by when, and what
              document proves it is done. A handshake on mold is how
              closing-day surprises are born.
            </p>
          </div>
        </div>
      </section>

      {/* Lenders and insurers */}
      <section className="block alt" aria-labelledby="lenders-insurers">
        <div className="wrap">
          <span className="eyebrow reveal">The other parties</span>
          <h2 id="lenders-insurers" className="reveal">
            Lenders, Insurers, and Appraisers: Why They Care
          </h2>
          <div className="richtext">
            <p>
              You are not the only one reading the inspection report. A
              lender wants to know the house securing the loan is sound; an
              insurer wants to know the house they are covering is not
              already damaged; an appraiser wants to know the condition they
              are valuing. An unresolved mold flag can slow all three down,
              because none of them can price an unknown problem.
            </p>
            <p>
              The document that unblocks them is the same one that protects
              you: the post-remediation clearance report. It is the written
              proof the job was done — visual inspection, moisture readings
              back in normal range, and spore counts compared against an
              outdoor baseline. Lenders and insurers may ask for it before
              they proceed, so getting the scope and clearance handled early
              in the transaction is not just good practice, it is what keeps
              the closing date intact.
            </p>
            <p>
              If you are buying with a credit and plan to remediate after
              closing, tell your insurer what the plan is and keep the
              paperwork. A documented, scheduled remediation reads very
              differently to an insurer than an undocumented problem
              discovered after the policy starts.
            </p>
          </div>
        </div>
      </section>

      {/* After closing */}
      <section className="block" aria-labelledby="after-closing">
        <div className="wrap">
          <span className="eyebrow reveal">After the keys</span>
          <h2 id="after-closing" className="reveal">
            After Closing: Your First 30 Days
          </h2>
          <div className="richtext">
            <p>
              Whether the seller remediated before closing or you took a
              credit and did it yourself, the first month in the house is
              when you confirm the problem is actually solved.
            </p>
            <ul>
              <li>
                <strong>Confirm the moisture source is fixed.</strong> If
                the cause was a leak, a drainage issue, or a bath fan
                venting into the attic, verify the repair happened — with
                the receipt — not just the mold cleanup. Mold without a
                fixed cause always returns.
              </li>
              <li>
                <strong>Watch the repaired areas.</strong> Check the spots
                that were worked on after the first heavy rain and after
                the first humid week. Any returning musty smell or staining
                means the source is still active.
              </li>
              <li>
                <strong>Keep indoor humidity below 60%, ideally 30–50%</strong>{" "}
                per EPA guidance. A humidity log helps you spot a damp
                room before it becomes a mold room — our{" "}
                <Link href="/tools/humidity-log/">humidity log</Link>{" "}
                is built for exactly that.
              </li>
              <li>
                <strong>File everything in one place.</strong> Inspection
                report, remediation scope, invoices, clearance report. When
                you sell the home someday, these are the documents that
                turn "there was mold" into "there was mold, professionally
                remediated, here is the proof." Our{" "}
                <Link href="/guides/selling-home/">selling-home guide</Link>{" "}
                explains how that file protects your sale price later.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Buying with Mold: Quick Answers" />

      <CtaBand
        title="Buying a home with a mold flag?"
        sub="Get a written scope and fixed quote before you negotiate — free inspection, documented findings, no obligation."
      />
    </>
  );
}
