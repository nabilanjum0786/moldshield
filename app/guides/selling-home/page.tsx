import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Selling a Home With Mold (Ohio): Disclosure, Inspection Strategy, Negotiation | ${siteConfig.brandName}`,
  description:
    "Ohio's mold disclosure rule, pre-listing inspection strategy, why deals die at inspection, and whether to remediate before listing or credit the buyer.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/selling-home/` },
};

const FAQS = [
  {
    question: "Do I have to disclose mold when selling my home in Ohio?",
    answer:
      "Yes. Ohio's Residential Property Disclosure Law (ORC 5302.30) requires sellers to disclose known defects in writing, and the state's disclosure form asks directly whether the property has ever been inspected for mold by a qualified inspector — with a follow-up requiring details of any inspection report and remediation. This is educational information about the law, not legal advice; consult a real-estate attorney for your situation.",
  },
  {
    question: "Should I remediate mold before listing or credit the buyer?",
    answer:
      "General guidance: remediating before listing usually produces the better outcome — the problem is solved, documented, and can't be used against you at inspection. A credit can work, but buyers typically overestimate the cost and discount the offer accordingly. Get a written scope and fixed quote either way so you're negotiating with a real number.",
  },
  {
    question: "Will mold kill my home sale?",
    answer:
      "Undocumented mold kills deals; documented, remediated mold usually doesn't. Buyers walk from mold they find at inspection — especially when the scope and cost are unknown. A completed remediation with a written scope, invoices, and post-remediation clearance testing turns 'there was mold' into a selling point about a well-maintained home.",
  },
  {
    question: "What is post-remediation clearance testing and why does it matter for a sale?",
    answer:
      "After remediation, an independent party verifies the work: visual inspection, moisture readings back in normal range, and indoor spore counts compared against an outdoor baseline. The written clearance report is the document that proves the job was done — buyers, agents, and sometimes lenders or insurers rely on it. See our buying-home guide for how buyers use these documents.",
  },
  {
    question: "Can a buyer back out if mold is found at inspection?",
    answer:
      "That depends on the contract and the inspection contingency, not on the mold itself — ask your agent or a real-estate attorney about your specific contract. What you can control is whether the finding becomes a surprise: a seller who inspects before listing, remediates with a written scope, and discloses with a clearance report attached has removed the unknowns that make buyers walk away.",
  },
  {
    question: "What documents should I hand the buyer about a past mold problem?",
    answer:
      "The full file: the original inspection report, the written remediation scope with a fixed price, the invoices, evidence the moisture source was repaired (plumber or roofer invoice), and the independent clearance report — visual inspection, moisture readings back in normal range, and spore counts compared against an outdoor baseline. That file turns 'there was mold' into 'there was mold, professionally remediated, here is the proof.'",
  },
];

export default function SellingHomePage() {
  const url = `${siteConfig.siteUrl}/guides/selling-home/`;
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
          { name: "Selling a Home With Mold" },
        ]}
      />
      <HubHero
        h1="Selling a Home With Mold (Ohio)"
        answer="Mold doesn't have to cost you the sale — but undocumented mold almost always costs you something at the negotiating table. This guide covers Ohio's disclosure rule (verified below), why deals die at inspection, and the remediate-vs-credit decision. Educational guidance, not legal advice."
      />

      {/* Ohio disclosure — VERIFIED (same claim as buying-home guide) */}
      <section className="block" aria-labelledby="ohio-disclosure">
        <div className="wrap">
          <span className="eyebrow reveal">Verified: Ohio</span>
          <h2 id="ohio-disclosure" className="reveal">
            Ohio's Mold Disclosure Rule for Sellers
          </h2>
          <div className="richtext">
            <p>
              Ohio's Residential Property Disclosure Law (ORC Section 5302.30)
              requires sellers of residential property to disclose known
              defects in writing on the state's disclosure form. As documented
              in our{" "}
              <Link href="/guides/buying-home/">buying-a-home guide</Link>,
              the form asks water-intrusion questions and this question
              directly:
            </p>
            <blockquote className="speakable">
              "Have you ever had the property inspected for mold by a qualified
              inspector?" — with a follow-up requiring details of the
              inspection report and any remediation undertaken.
            </blockquote>
            <p>
              Answering yes means describing what was found and what was done
              about it. Answering no when you knew of a problem is where legal
              liability lives. The practical takeaway for sellers:{" "}
              <strong>disclosure is mandatory either way — what you control is
              what the disclosure says.</strong> "Mold found, professionally
              remediated, clearance report attached" is a disclosed,
              neutralized fact. "Mold found at the buyer's inspection, no
              records of repair" is a negotiating weapon handed to the other
              side. (
              <a
                href="https://codes.ohio.gov/ohio-revised-code/section-5302.30"
                rel="noopener noreferrer"
              >
                ORC 5302.30
              </a>
              ;{" "}
              <a
                href="https://www.lisasiskoteam.com/blog/ohio-residential-property-disclosure-form-guide"
                rel="noopener noreferrer"
              >
                Ohio disclosure form guide
              </a>
              )
            </p>
          </div>
        </div>
      </section>

      {/* Pre-listing strategy */}
      <section className="block alt" aria-labelledby="prelisting">
        <div className="wrap">
          <span className="eyebrow reveal">The strategy · general guidance</span>
          <h2 id="prelisting" className="reveal">
            Pre-Listing Inspection Strategy: Find It Before They Do
          </h2>
          <div className="richtext">
            <p>
              The single best strategy for selling a home with mold is also the
              simplest: <strong>be the first to find it, document it, and fix
              it</strong>. The order matters:
            </p>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Inspect before you list.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Get a qualified mold inspection of the usual hiding spots —
                    attic, basement, crawl space, bathrooms, HVAC — before the
                    home hits the market. Finding the problem on your schedule
                    is always cheaper than finding it on the buyer's.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Get a written remediation scope with a fixed price.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    A qualified remediator documents areas, methods, and price
                    in writing. See our{" "}
                    <Link href="/guides/proper-scope/">
                      proper scope-of-work guide
                    </Link>{" "}
                    for what that document must include. This number is your
                    negotiating anchor for everything that follows.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Remediate, then get clearance testing.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Complete the work and have an independent party verify it —
                    visual inspection, moisture readings normal, spore counts
                    against an outdoor baseline. Keep the clearance report with
                    your closing documents.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  4
                </span>
                <div>
                  <strong>Disclose with the documentation.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    On Ohio's disclosure form, you answer the mold-inspection
                    question honestly — and attach the inspection report,
                    remediation invoice, and clearance report. The disclosure
                    that kills deals is the surprise one; the disclosure with
                    proof of resolution is a non-event.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Why deals die */}
      <section className="block" aria-labelledby="deals-die">
        <div className="wrap">
          <span className="eyebrow reveal">The failure pattern · general guidance</span>
          <h2 id="deals-die" className="reveal">
            Why Deals Die at Inspection — and How to Prevent It
          </h2>
          <div className="richtext">
            <p>
              Deals rarely die because mold exists. They die because of what
              <em> unknown</em> mold creates: <strong>fear, delay, and an
              information gap the buyer fills with the worst case.</strong> The
              sequence is predictable — the inspector notes "visible mold,
              recommend specialist evaluation," the buyer panics, the agent asks
              for a credit, nobody has a real number, and the negotiation
              stalls or collapses.
            </p>
            <p>
              Prevention has three layers, all cheap compared to a dead deal:
            </p>
            <ul>
              <li>
                <strong>Documentation beats discovery.</strong> A seller who
                hands over a written scope, a fixed quote, and a clearance
                report removes the unknowns that breed worst-case thinking.
              </li>
              <li>
                <strong>Fix the moisture source visibly.</strong> Buyers' fear
                spikes when they suspect the mold will return. Documenting that
                the roof, gutter, or plumbing issue feeding it was repaired —
                with the receipt — closes the loop.
              </li>
              <li>
                <strong>Never hide it.</strong> In Ohio, concealment is both a
                legal exposure and a deal-killer: when the buyer's inspector
                finds what the seller didn't mention, trust evaporates and the
                negotiation gets adversarial. Buyers walk from mold they find,
                not mold you disclose.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Remediate vs credit */}
      <section className="block alt" aria-labelledby="remediate-vs-credit">
        <div className="wrap">
          <span className="eyebrow reveal">The framing decision · general guidance</span>
          <h2 id="remediate-vs-credit" className="reveal">
            Remediate Before Listing vs. Credit to the Buyer
          </h2>
          <div className="richtext">
            <p>
              There are two honest ways to handle mold in a sale. Neither is
              automatically wrong — but one usually wins on price:
            </p>
            <ul>
              <li>
                <strong>Remediate before listing (usually better).</strong> The
                problem is solved, documented, and disclosed with proof. The
                listing attracts buyers without a mold discount baked in, and
                the inspection finds nothing to argue about. Best when the
                scope is clear and the work is affordable.
              </li>
              <li>
                <strong>Credit to the buyer (workable, but discounted).</strong>{" "}
                The buyer gets a closing credit to handle the job after
                possession. The catch: buyers consistently overestimate
                remediation costs and discount the offer by more than the job
                would actually cost — plus they may pick a cheap, incomplete
                fix. If you offer a credit, base it on a real written quote, not
                a guess, so the negotiation stays anchored.
              </li>
            </ul>
            <p>
              <strong>The rule that covers both:</strong> never negotiate mold
              without a real number. Get the written scope and fixed quote
              first — it's the cheapest document you'll produce in the whole
              sale, and it's the one that keeps the negotiation about the fix
              instead of about the fear.
            </p>
          </div>
        </div>
      </section>

      {/* Buyer's inspection */}
      <section className="block" aria-labelledby="buyers-inspection">
        <div className="wrap">
          <span className="eyebrow reveal">The other side of the table</span>
          <h2 id="buyers-inspection" className="reveal">
            The Buyer's Inspection: What Inspectors Actually Flag
          </h2>
          <div className="richtext">
            <p>
              To sell well, it helps to know what the other side is looking
              for. A buyer's inspector walks the same hiding spots you
              should have checked before listing — attic, basement, crawl
              space, bathrooms, HVAC — and the note that kills deals is
              almost always the same sentence: "visible mold, recommend
              specialist evaluation." That sentence does not say the house is
              uninhabitable. It says the inspector found something outside
              their scope and nobody has priced it yet — and that gap is
              where fear moves in.
            </p>
            <p>
              The inspector's report, when it is a good one, answers five
              questions: where exactly, how extensive, what is the moisture
              source, what are the moisture readings, and what was tested.
              Size decides whether the job is a small cleanup or a
              professional remediation — the widely cited EPA guideline draws
              the homeowner line around 10 square feet — and the moisture
              source decides whether the job will hold. If your pre-listing
              inspection already answered those five questions, the buyer's
              inspector has nothing new to add, and the negotiation stays
              about the fix instead of about the fear.
            </p>
            <p>
              One practical point: do not be present and defensive during the
              buyer's inspection, and do not try to steer the inspector away
              from a spot you know about. The inspector will find it anyway,
              and the discovery will read as concealment. The rooms you
              already inspected, documented, and fixed are not a liability —
              they are the proof that the house was maintained.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing in dollars */}
      <section className="block alt" aria-labelledby="pricing-dollars">
        <div className="wrap">
          <span className="eyebrow reveal">The numbers</span>
          <h2 id="pricing-dollars" className="reveal">
            Pricing the Mold Problem: What the Numbers Actually Look Like
          </h2>
          <div className="richtext">
            <p>
              Buyers overestimate remediation costs. That is not an insult —
              it is the predictable result of pricing an unknown problem. A
              buyer who has never hired a remediator hears "mold" and
              imagines the worst case, then discounts the offer by that
              imagined number. The seller's job is to replace the imagined
              number with a real one.
            </p>
            <p>
              As a rough anchor, typical residential remediation commonly
              falls in the $1,500–$3,500 range, while basement jobs often
              run $3,000–$10,000+ because of the area and the drying
              involved — and HomeAdvisor's 2026 data puts the national
              typical range at $1,223–$3,757. Your job will be priced on its
              own scope, not on any national average, which is exactly why
              the written quote matters: it is the number that stops the
              buyer from discounting the offer by three times the real cost.
            </p>
            <p>
              The remediate-before-listing case is usually the better deal
              for the seller, for a simple reason: you pay the real price
              once, and the listing attracts buyers without a mold discount
              baked in. The credit case costs you the buyer's imagined price,
              which is almost always higher than the real one. If you offer a
              credit, base it on the real written quote, not a guess, so the
              negotiation stays anchored to the fix.
            </p>
          </div>
        </div>
      </section>

      {/* Agent's role */}
      <section className="block" aria-labelledby="agent-role">
        <div className="wrap">
          <span className="eyebrow reveal">Your team</span>
          <h2 id="agent-role" className="reveal">
            Your Agent's Role in a Mold Disclosure
          </h2>
          <div className="richtext">
            <p>
              Your listing agent is not a mold expert, and should not pretend
              to be one. Their job is narrower and more valuable: making sure
              the disclosure is complete, the documentation is attached, and
              the story the listing tells is the true one — "mold found,
              professionally remediated, clearance report attached" rather
              than a silence the buyer's inspector fills in.
            </p>
            <ul>
              <li>
                <strong>Give the agent the file early.</strong> Inspection
                report, written scope, invoices, clearance report, and
                evidence the moisture source was repaired. An agent who has
                the documents can answer buyer questions the same day; an
                agent who does not has to stall, and stalling reads as
                hiding.
              </li>
              <li>
                <strong>Let the agent set the framing, not the facts.</strong>{" "}
                The facts are the documents. The framing is how they are
                presented — disclosed upfront with proof, not discovered at
                inspection without any.
              </li>
              <li>
                <strong>Ask the agent what the local market expects.</strong>{" "}
                Disclosure forms, lookback expectations, and what buyers in
                your area ask for vary. Your agent knows the local pattern;
                this guide is educational, not legal advice, and your agent
                or a local real-estate attorney is the right source for how
                mold is treated in your state.
              </li>
            </ul>
            <p>
              If your agent suggests leaving the mold off the disclosure, get
              a different agent. In Ohio, concealment is both a legal
              exposure and a deal-killer: when the buyer's inspector finds
              what the seller did not mention, trust evaporates and the
              negotiation gets adversarial.
            </p>
          </div>
        </div>
      </section>

      {/* Paperwork packet */}
      <section className="block alt" aria-labelledby="paperwork-packet">
        <div className="wrap">
          <span className="eyebrow reveal">The handover</span>
          <h2 id="paperwork-packet" className="reveal">
            The Paperwork Packet: What to Hand the Buyer
          </h2>
          <div className="richtext">
            <p>
              When the buyer asks about the mold history — and they will —
              the answer should be a file, not a story. One file, five
              pieces, each answering a different question:
            </p>
            <ul>
              <li>
                <strong>The original inspection report</strong> — what was
                found, where, and how extensive. This tells the buyer the
                problem was real and measured.
              </li>
              <li>
                <strong>The written remediation scope</strong> — areas worked
                on, materials removed or cleaned, method per area, and a fixed
                price. This tells the buyer the job was a real remediation,
                not a spray-and-paint cover-up. Our{" "}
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
                <strong>Evidence the moisture source was repaired</strong> —
                the plumber or roofer invoice, not just the mold cleanup.
                This is the piece buyers care about most, because it answers
                "will it come back?"
              </li>
              <li>
                <strong>The clearance report</strong> — independent
                verification after the work: visual inspection, moisture
                readings back in normal range, and spore counts compared
                against an outdoor baseline. This is the document that proves
                the job worked — and the one lenders and insurers may ask
                for.
              </li>
            </ul>
            <p>
              Hand the packet over with the disclosure, before the buyer's
              inspection. A buyer who receives proof upfront has nothing to
              discover and nothing to fear; a buyer who discovers the history
              at inspection has both.
            </p>
          </div>
        </div>
      </section>

      {/* If the deal falls through */}
      <section className="block" aria-labelledby="deal-falls-through">
        <div className="wrap">
          <span className="eyebrow reveal">Plan B</span>
          <h2 id="deal-falls-through" className="reveal">
            If the Deal Falls Through Anyway
          </h2>
          <div className="richtext">
            <p>
              Sometimes a deal dies even when you did everything right — a
              buyer gets cold feet, a lender balks, a contingency fails. A
              dead deal is not a wasted remediation. Everything you built
              for the first buyer transfers to the next one: the inspection
              report, the written scope, the invoices, the moisture-source
              repair, and the clearance report are all still true, still
              dated, and still in the file.
            </p>
            <p>
              What changes is the disclosure. The next buyer gets the same
              honest answer on Ohio's disclosure form — the mold-inspection
              question answered yes, with details of the inspection report
              and remediation attached — and the same packet. In fact the
              second listing is stronger than the first, because the house
              now has a documented, verified history instead of a fresh
              problem. The work you did does not expire with the contract.
            </p>
            <p>
              The one thing to do before relisting: check the repaired areas
              once more after the next heavy rain. If the moisture source
              repair holds and there is no returning smell or staining, the
              file is complete and the house is ready to show again.
            </p>
          </div>
        </div>
      </section>

      {/* After closing */}
      <section className="block alt" aria-labelledby="after-closing-seller">
        <div className="wrap">
          <span className="eyebrow reveal">After the sale</span>
          <h2 id="after-closing-seller" className="reveal">
            After Closing: What Stays With You
          </h2>
          <div className="richtext">
            <p>
              Closing does not erase the disclosure. Keep your own copies of
              everything — the disclosure form as filed, the inspection
              report, the scope, the invoices, the moisture-source repair
              evidence, and the clearance report — for as long as you keep
              any sale records. If a question ever comes up about what you
              knew and what you disclosed, that file is your answer.
            </p>
            <p>
              The practical takeaway is the one this whole guide keeps
              returning to: disclosure is mandatory either way — what you
              control is what the disclosure says. "Mold found,
              professionally remediated, clearance report attached" is a
              disclosed, neutralized fact. It protected your sale price, it
              protected the buyer, and it will protect you long after the
              closing date.
            </p>
          </div>
        </div>
      </section>

      {/* Timing */}
      <section className="block" aria-labelledby="timing">
        <div className="wrap">
          <span className="eyebrow reveal">The calendar</span>
          <h2 id="timing" className="reveal">
            Timing: When to Start Before Listing
          </h2>
          <div className="richtext">
            <p>
              The pre-listing sequence — inspect, scope, remediate, verify,
              disclose — takes weeks, not days, and the slow part is not the
              cleaning. Typical contained jobs run 1–3 days and whole-house
              jobs 3–10+ days, but the drying phase takes longer than the
              cleaning, and clearance testing happens only after the work is
              done and the materials are verified dry. A scope that promises
              same-day everything for a large job is a red flag, not a
              bargain.
            </p>
            <p>
              Start the inspection at least a month before you plan to list,
              and longer if the house has a basement, a crawl space, or a
              history of water problems. That leaves room for a change order
              if the crew finds hidden growth once materials are opened, for
              the moisture-source repair to be scheduled with a different
              trade, and for clearance testing to come back clean before the
              listing photos are taken. The seller who starts early lists
              with proof in hand; the seller who starts late lists with a
              problem still in progress — and buyers can tell the difference.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Selling with Mold: Quick Answers" />

      <CtaBand
        title="Selling a home with a mold flag?"
        sub="Get a written scope and fixed quote before you list — free inspection, documented findings, clearance testing available."
      />
    </>
  );
}
