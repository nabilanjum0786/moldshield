import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mold Playbook for Property Managers: Intake, Documentation, Vendors | ${siteConfig.brandName}`,
  description:
    "A property manager's mold playbook: tenant complaint intake protocol, documentation standards, multi-unit moisture patterns, vendor vetting, and Ohio landlord obligations.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/property-managers/` },
};

const FAQS = [
  {
    question: "What should a property manager do first when a tenant reports mold?",
    answer:
      "Log the complaint in writing with the date, take the tenant's description, and schedule a unit visit within days — not weeks. Photograph and moisture-test the area, identify the moisture source, and notify the owner. Fast, documented response protects the tenant, the property, and the manager. Our landlord letter generator gives tenants a formal written-notice tool that makes the paper trail cleaner for everyone.",
  },
  {
    question: "Can a property manager be liable for ignoring mold complaints?",
    answer:
      "Generally, yes — that's why documentation matters. Under Ohio law (ORC 5321.04), landlords must comply with applicable health and safety codes and make all repairs reasonably necessary to keep the premises fit and habitable. A documented history of ignored complaints is the evidence tenants use in disputes. This is general information, not legal advice — consult an attorney for your portfolio.",
  },
  {
    question: "How do you vet a mold remediation vendor for rental properties?",
    answer:
      "Demand a written scope of work with fixed pricing before authorizing any job: areas to be worked, materials removed vs. cleaned, method per area, containment plan, and post-remediation verification. Compare it against our proper scope-of-work guide and interview vendors with the questions in our interview kit. Never authorize work on a phone quote alone — at portfolio scale, the phone-quote jobs are where budgets die.",
  },
  {
    question: "Should the tenant or the landlord handle small mold in a rental?",
    answer:
      "Responsibility follows the cause, not the size. Mold caused by a building defect — roof or plumbing leaks, HVAC condensation, inadequate ventilation — is a landlord responsibility under Ohio law. Mold caused by tenant behavior (never running the bath fan, drying laundry indoors without ventilation) is a different conversation, but document the cause either way. When in doubt, treat the moisture source as the owner's problem to investigate.",
  },
  {
    question: "What should I tell a tenant while a mold job is in progress?",
    answer:
      "Tell them what is happening, when, and what they need to do — in writing. Name the moisture source if you know it, the dates the work will run, whether they need to stay out of the work zone, and when verification happens. Tenants who are kept informed rarely escalate; tenants who hear nothing assume the worst. Keep a copy of every message in the case file.",
  },
  {
    question: "What should I check for mold between tenants?",
    answer:
      "Walk every room with the same eyes as a buyer: musty smell in the basement, attic, or closets; staining or bubbling paint around windows and ceilings; soft baseboards; a bath fan that will not hold tissue to the grille; and the under-sink cabinets. Turnover is the cheapest inspection window you will ever have — the unit is empty, the walls are bare, and anything you find now costs less than the same problem found by the next tenant.",
  },
];

export default function PropertyManagersPage() {
  const url = `${siteConfig.siteUrl}/guides/property-managers/`;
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
          { name: "Mold Playbook for Property Managers" },
        ]}
      />
      <HubHero
        h1="Mold Playbook for Property Managers"
        answer="For property managers, mold is a process problem: intake, document, diagnose the moisture source, fix it with a vetted vendor, verify. This playbook covers the full cycle — including your Ohio legal obligations (general information, not legal advice)."
      />

      {/* Intake protocol */}
      <section className="block" aria-labelledby="intake">
        <div className="wrap">
          <span className="eyebrow reveal">Step 1 · general guidance</span>
          <h2 id="intake" className="reveal">
            Tenant Complaint Intake Protocol
          </h2>
          <div className="richtext">
            <p>
              Every mold complaint should enter a written intake process the day
              it arrives. Verbal reports that never get logged are how managers
              end up in "you never told me" disputes. The protocol:
            </p>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Log it in writing immediately.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Date, unit, tenant name, the tenant's own description, and
                    how the report arrived (call, email, portal). A shared
                    log or ticketing system beats a sticky note — and if the
                    tenant sent written notice, keep their original.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Point the tenant at formal written notice.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Our free{" "}
                    <Link href="/tools/landlord-letter/">
                      landlord letter generator
                    </Link>{" "}
                    gives tenants a structured written complaint referencing
                    Ohio law — which, counterintuitively, helps you: a formal
                    written record starts the clock cleanly for both sides.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Visit the unit within days.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Photograph the area, take moisture readings if you have a
                    meter, and ask about leaks, condensation, and ventilation
                    habits. You're scoping, not diagnosing — your job is to
                    determine whether this needs a vendor or a conversation.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  4
                </span>
                <div>
                  <strong>Notify the owner and propose the fix.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Owners hate surprises more than they hate invoices. Send a
                    written summary with photos, the likely moisture source, and
                    a proposed action with a cost range — not just "there's mold
                    in unit 4."
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Documentation standards */}
      <section className="block alt" aria-labelledby="documentation">
        <div className="wrap">
          <span className="eyebrow reveal">Step 2 · general guidance</span>
          <h2 id="documentation" className="reveal">
            Documentation Standards: The Paper Trail Is the Product
          </h2>
          <div className="richtext">
            <p>
              In every tenant dispute, health complaint, and insurance claim,
              the winner is the party with the documents. For each mold case,
              keep one file containing:
            </p>
            <ul>
              <li>The tenant's original written complaint (date-stamped).</li>
              <li>Your unit-visit photos and notes, with moisture readings.</li>
              <li>
                The vendor's written scope of work and fixed quote — not a
                phone estimate.
              </li>
              <li>The remediation invoice and any post-remediation clearance.</li>
              <li>
                Evidence the moisture source was repaired (plumber or roofer
                invoice), not just the mold cleaned.
              </li>
              <li>
                Your written confirmation to the tenant that the issue was
                resolved.
              </li>
            </ul>
            <p>
              This file is worth more than the remediation itself: it resolves
              liability questions, supports insurance claims, and — when the
              owner eventually sells the building — converts "there was mold in
              the rentals" into documented professional handling.
            </p>
          </div>
        </div>
      </section>

      {/* Multi-unit moisture patterns — general building science */}
      <section className="block" aria-labelledby="multi-unit">
        <div className="wrap">
          <span className="eyebrow reveal">
            Step 3 · general building science
          </span>
          <h2 id="multi-unit" className="reveal">
            Multi-Unit Moisture Patterns Worth Knowing
          </h2>
          <div className="richtext">
            <p>
              Single-family mold is usually one leak in one place. Multi-unit
              buildings have patterns — and knowing them helps you triage
              faster:
            </p>
            <ul>
              <li>
                <strong>Top-floor units under flat or low-slope roofs:</strong>{" "}
                roof leaks show up as ceiling mold on the top floor first. If
                multiple top units report mold, suspect the roof, not the
                tenants.
              </li>
              <li>
                <strong>Stacked bathrooms and kitchens:</strong> plumbing runs
                in shared walls mean a leak in unit 6B shows up as mold in 5B.
                When the complaint is below the source, test the plumbing
                above.
              </li>
              <li>
                <strong>Shared HVAC:</strong> condensation and drain-line
                problems in a central system affect every unit on the run. Musty
                supply vents across multiple units are a system problem, not a
                unit problem.
              </li>
              <li>
                <strong>Slab-on-grade ground floors:</strong> moisture wicking
                up through the slab causes recurring floor-level mold that
                cleaning never permanently fixes — the fix is below, not on
                the surface.
              </li>
              <li>
                <strong>Stairwell and common-wall humidity:</strong> inadequate
                ventilation in shared spaces pushes humidity into units. Bath
                fans that vent into attics instead of outside are a classic.
              </li>
            </ul>
            <p>
              This is general building science, not a diagnosis of your
              building. The pattern recognition just tells you where to look
              first when the second complaint lands.
            </p>
          </div>
        </div>
      </section>

      {/* Vendor vetting */}
      <section className="block alt" aria-labelledby="vendor-vetting">
        <div className="wrap">
          <span className="eyebrow reveal">Step 4 · general guidance</span>
          <h2 id="vendor-vetting" className="reveal">
            Vendor Vetting at Portfolio Scale
          </h2>
          <div className="richtext">
            <p>
              At portfolio scale, your biggest cost isn't the remediation —
              it's authorizing the wrong job. Before you approve any vendor:
            </p>
            <ul>
              <li>
                <strong>Demand a written scope with fixed pricing.</strong>{" "}
                Compare it against our{" "}
                <Link href="/guides/proper-scope/">proper scope-of-work guide</Link>{" "}
                — areas to be worked, materials removed vs. cleaned, method per
                area, containment plan, and post-remediation verification. No
                scope, no authorization.
              </li>
              <li>
                <strong>Interview with the kit.</strong> Run vendors through the
                questions in our{" "}
                <Link href="/tools/interview-kit/">contractor interview kit</Link>{" "}
                — licensing, insurance, containment practice, how they handle
                moisture-source repair they don't do themselves.
              </li>
              <li>
                <strong>Separate the roles.</strong> The inspector who finds the
                mold should ideally not be the contractor paid to remove it —
                especially when you're approving spend on someone else's
                building.
              </li>
              <li>
                <strong>Keep two or three vetted vendors.</strong> One vendor is
                a single point of failure and a pricing monopoly. Competitive
                scopes on every job above a threshold you set.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Ohio obligations — VERIFIED (reuse verified claim from letter generator) */}
      <section className="block" aria-labelledby="ohio-obligations">
        <div className="wrap">
          <span className="eyebrow reveal">Verified: Ohio law</span>
          <h2 id="ohio-obligations" className="reveal">
            Ohio Landlord Obligations (General Reference)
          </h2>
          <div className="richtext">
            <p>
              Under Ohio Revised Code §5321.04(A) — verified in our{" "}
              <Link href="/tools/landlord-letter/">
                landlord letter generator
              </Link>{" "}
              against the official text — a landlord who is a party to a rental
              agreement must (1) comply with all applicable building, housing,
              health, and safety codes that materially affect health and
              safety, and (2) "make all repairs and do whatever is reasonably
              necessary to put and keep the premises in a fit and habitable
              condition." A mold condition caused by a building defect, plumbing
              failure, or another issue within the landlord's control falls
              under this duty. (
              <a
                href="https://codes.ohio.gov/ohio-revised-code/section-5321.04"
                rel="noopener noreferrer"
              >
                ORC 5321.04
              </a>
              )
            </p>
            <p>
              Practical meaning for managers: when the moisture source is a
              building issue, the repair obligation is the landlord's — and the
              intake, documentation, and vendor-vetting steps above are how you
              demonstrate it was handled diligently. This is general
              information about the statute, not legal advice for your
              portfolio; consult an attorney for disputes.
            </p>
          </div>
        </div>
      </section>

      {/* Tenant communication */}
      <section className="block alt" aria-labelledby="tenant-comms">
        <div className="wrap">
          <span className="eyebrow reveal">Step 1b · general guidance</span>
          <h2 id="tenant-comms" className="reveal">
            Tenant Communication: What to Say and When
          </h2>
          <div className="richtext">
            <p>
              Most mold disputes are not about the mold. They are about
              silence: a tenant reports a problem, hears nothing for two
              weeks, and concludes the manager does not care. The fix is a
              communication routine with three messages, all in writing.
            </p>
            <h3>The three messages</h3>
            <ul>
              <li>
                <strong>Acknowledgement, the same day the complaint arrives.</strong>{" "}
                Confirm you received it, restate the problem in the tenant's
                own words, and say when you will visit. This one message
                prevents most escalations, because the tenant now knows the
                clock is running.
              </li>
              <li>
                <strong>The visit summary, within a day of the visit.</strong>{" "}
                What you saw, what you photographed, what the moisture
                readings showed, and what happens next — vendor visit, repair
                scheduled, or a conversation about ventilation habits. If you
                do not know the cause yet, say so; "we are still diagnosing"
                is a real update, and silence is not.
              </li>
              <li>
                <strong>Resolution confirmation, after the work and the
                verification.</strong> What was done, what was fixed at the
                source, and the clearance result. This closes the case file
                and gives the tenant a document to point at if the problem
                ever returns.
              </li>
            </ul>
            <h3>What not to do</h3>
            <p>
              Do not diagnose health questions — that conversation belongs
              with the tenant's doctor, not with a property manager. Do not
              promise a date you cannot keep; a missed promise damages trust
              more than a longer honest timeline. And do not discuss the
              problem verbally and forget to write it down: if it is not in
              the file, it did not happen, and in every tenant dispute the
              winner is the party with the documents.
            </p>
          </div>
        </div>
      </section>

      {/* Turnover protocol */}
      <section className="block" aria-labelledby="turnover">
        <div className="wrap">
          <span className="eyebrow reveal">Step 2b · general guidance</span>
          <h2 id="turnover" className="reveal">
            Turnover Protocol: Between Tenants
          </h2>
          <div className="richtext">
            <p>
              Turnover is the cheapest inspection window you will ever have.
              The unit is empty, the walls are bare, the closets are open,
              and anything you find now costs less than the same problem found
              by the next tenant — who will report it as an emergency on a
              Friday night.
            </p>
            <ol className="steps">
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  1
                </span>
                <div>
                  <strong>Walk every room with a nose and a flashlight.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Musty smell in the basement, attic, or closets; staining
                    or bubbling paint around windows and ceilings; soft or
                    swollen baseboards; condensation on windows. Open every
                    closet on an exterior wall and check the back wall.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  2
                </span>
                <div>
                  <strong>Test the ventilation.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Hold toilet paper to each bath fan grille while it runs —
                    if it will not hold, the fan is undersized or vented wrong.
                    Confirm fans vent outside, not into the attic. Check the
                    HVAC drain pan and condensate line.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  3
                </span>
                <div>
                  <strong>Open every under-sink cabinet.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Damp or swollen cabinet floors, slow drips at the P-trap
                    or supply connections — check with dry hands, and run the
                    faucet while watching, since leaks often only show under
                    pressure.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  4
                </span>
                <div>
                  <strong>Moisture-meter anything suspicious.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    A meter reading turns a suspicion into a scope. If a wall
                    reads wet, do not paint over it — paint traps the growth
                    behind the coating and the next tenant finds it for you.
                  </p>
                </div>
              </li>
              <li className="reveal">
                <span className="step-n" aria-hidden="true">
                  5
                </span>
                <div>
                  <strong>File the walk-through.</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    Photos and notes, dated, in the unit file. A clean
                    turnover record is the baseline that proves the next
                    complaint is new — and it is the document an owner asks
                    for when a tenant reports a problem six months in.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Tenant-caused moisture */}
      <section className="block alt" aria-labelledby="tenant-caused">
        <div className="wrap">
          <span className="eyebrow reveal">The hard conversation</span>
          <h2 id="tenant-caused" className="reveal">
            When the Tenant Causes the Moisture
          </h2>
          <div className="richtext">
            <p>
              Not every mold problem is a building defect. Some of it is
              behavior: a bath fan that never runs, laundry dried indoors
              without ventilation, windows kept shut in a humid unit, furniture
              pushed tight against a cold exterior wall. The responsibility
              follows the cause, not the size — mold from a building defect is
              a landlord responsibility under Ohio law, and mold from tenant
              behavior is a different conversation. But either way, document
              the cause.
            </p>
            <p>
              The conversation works best as education, not accusation. Most
              tenants have never been told that a bathroom produces gallons
              of water vapor per shower, or that running the fan during every
              shower and for 30 minutes after is what keeps the grout dry, or
              that drying laundry indoors without ventilation adds that
              moisture to the room. A one-page move-in sheet covering the fan,
              the humidity range (keep indoor relative humidity below 60%,
              ideally 30–50% per EPA guidance), and the air gap behind
              furniture on exterior walls prevents more mold than any
              inspection — and it gives you a document to point at if the
              conversation ever becomes a dispute.
            </p>
            <p>
              When in doubt, treat the moisture source as the owner's problem
              to investigate. Investigating first and assigning responsibility
              second is cheaper than the reverse: if the "tenant behavior"
              turns out to be a bath fan venting into the attic, you have lost
              two weeks arguing about a building defect.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio budgeting */}
      <section className="block" aria-labelledby="portfolio-budget">
        <div className="wrap">
          <span className="eyebrow reveal">Step 5 · general guidance</span>
          <h2 id="portfolio-budget" className="reveal">
            Budgeting Mold Work Across a Portfolio
          </h2>
          <div className="richtext">
            <p>
              One mold job is a repair. Twenty mold jobs a year is a budget
              line, and managers who treat it as a surprise every time lose
              money to it. The numbers are not mysterious: typical residential
              remediation commonly falls in the $1,500–$3,500 range, basement
              jobs often run $3,000–$10,000+, and HomeAdvisor's 2026 data puts
              the national typical range at $1,223–$3,757. Your jobs will be
              priced on their own scopes, but those ranges are enough to set
              a reserve per unit per year and stop treating every job as an
              emergency.
            </p>
            <h3>Where the money actually goes</h3>
            <ul>
              <li>
                <strong>Small, fast jobs are cheap; late jobs are not.</strong>{" "}
                A problem caught at turnover or at the first complaint is a
                contained job. The same problem found six months later, after
                the growth spread behind a wall and the porous materials need
                removing, is a bigger scope, a longer timeline, and a vacant
                unit.
              </li>
              <li>
                <strong>Phone-quote jobs are where budgets die.</strong> Never
                authorize work on a phone quote alone — at portfolio scale,
                the phone-quote jobs are the ones that come back as change
                orders, disputes, and second remediations. Demand a written
                scope with fixed pricing before authorizing any job.
              </li>
              <li>
                <strong>Clearance testing is not overhead.</strong> The
                written clearance report — visual inspection, moisture
                readings back in normal range, spore counts against an outdoor
                baseline — is the document that closes the case, supports the
                insurance claim, and protects the owner at sale. Skipping it
                saves a little now and costs the file later.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Owner approval */}
      <section className="block alt" aria-labelledby="owner-approval">
        <div className="wrap">
          <span className="eyebrow reveal">Step 6 · general guidance</span>
          <h2 id="owner-approval" className="reveal">
            Working With Owners: Getting Approval Fast
          </h2>
          <div className="richtext">
            <p>
              Owners hate surprises more than they hate invoices. The approval
              that takes a week is the one that arrives as "there's mold in
              unit 4" with no photos, no cause, and no number. The approval
              that takes a day arrives as a one-page summary: the tenant's
              complaint, your visit photos, the likely moisture source, the
              vendor's written scope with a fixed price, and your
              recommendation. Owners approve documents, not alarms.
            </p>
            <p>
              Three habits make approvals fast. First, keep two or three
              vetted vendors, so every job above a threshold you set gets
              competitive scopes and no single vendor is a pricing monopoly.
              Second, separate the roles: the inspector who finds the mold
              should ideally not be the contractor paid to remove it,
              especially when you are approving spend on someone else's
              building. Third, report the moisture-source repair alongside
              the mold cleanup — owners understand "the pipe is fixed and the
              mold is gone" far better than "the mold is gone," because the
              first sentence answers the question that actually worries them:
              will it come back?
            </p>
            <p>
              And when the owner eventually sells the building, the case files
              you kept — complaint, photos, scope, invoice, clearance, repair
              evidence — convert "there was mold in the rentals" into
              documented professional handling. That file is worth more than
              the remediation itself.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Property Managers: Quick Answers" />

      <CtaBand
        title="Managing mold across multiple units?"
        sub="Free inspections with written scopes and fixed pricing — the documentation your owners and your files need."
      />
    </>
  );
}
