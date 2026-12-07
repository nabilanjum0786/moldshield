import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Faq } from "@/components/content";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, faqPageSchema, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Tenant Rights and Mold: Breaking a Lease, Withholding Rent, and Getting It Fixed`,
  description:
    "Mold in a rental? Written notice first, what the warranty of habitability means, when rent and lease options exist, and how to document it all.",
  alternates: { canonical: `${siteConfig.siteUrl}/guides/tenant-rights-mold/` },
};

const FAQS = [
  {
    question: "Can I break my lease because of mold?",
    answer:
      "Finding mold does not automatically let you break a lease. In Florida, for example, tenants must follow the legal process, and that starts with written notice to the landlord. Whether a lease can be ended depends on the state, the lease terms, and whether the mold comes from an unrepaired problem that breaches the warranty of habitability. This is general information, not legal advice: talk to a local tenant-rights organization or a housing lawyer before acting.",
  },
  {
    question: "Can I withhold rent until my landlord fixes the mold?",
    answer:
      "Tenants in online discussions often suggest withholding rent, but the Florida guidance in our research is clear that finding mold does not automatically allow you to stop paying rent. The rules for withholding rent vary by state, and stopping payment the wrong way can put a tenancy at risk. Follow the legal process for your state and get advice before withholding any rent.",
  },
  {
    question: "Is my landlord responsible for removing mold?",
    answer:
      "Generally, yes, when the mold comes from a problem the landlord is responsible for. Under the warranty of habitability, landlords must keep rental properties livable, and in California a landlord is generally responsible for fixing the moisture problem behind the mold. Mold from an unrepaired leak can breach the implied warranty of habitability. Tenants also have duties of their own, such as ventilating, running exhaust fans, and keeping items from touching walls.",
  },
  {
    question: "My landlord painted over the mold. Is that a fix?",
    answer:
      "No. A product labeled 'mold killing primer' does not kill mold, it hides it, and the mold keeps growing behind the fresh coat of paint. Landlords in Atlanta and Miami apartments have been filmed rolling this primer over walls instead of calling a professional. If your landlord painted over a mold complaint instead of investigating it, that is a cover-up, not a repair. Document it with photos and report it in writing.",
  },
];

export default function TenantRightsMoldPage() {
  const url = `${siteConfig.siteUrl}/guides/tenant-rights-mold/`;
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
          { name: "Tenant Rights and Mold" },
        ]}
      />
      <HubHero
        h1="Tenant Rights and Mold: What Renters Can Actually Do"
        answer="Mold in a rental is the most talked-about mold problem on social media, and the most misunderstood. Finding mold does not automatically let you break your lease or stop paying rent, but you do have rights, and the first step is always the same: put it in writing. This page is general information, not legal advice."
      />

      {/* Not legal advice, near the top */}
      <section className="block" aria-labelledby="not-legal-advice">
        <div className="wrap">
          <span className="eyebrow reveal">Read this first</span>
          <h2 id="not-legal-advice" className="reveal">
            General Information, Not Legal Advice
          </h2>
          <div className="richtext">
            <p>
              Tenant rights vary by state, and in some cases by city and by
              the terms of your lease. Nothing on this page is legal advice,
              and nothing here replaces a conversation with a local
              tenant-rights organization or a housing lawyer. What this page
              does is lay out, from published legal guides and real tenant
              stories, the steps that come up again and again: written
              notice, documentation, the landlord's duty to fix the moisture
              problem, and when to bring in code enforcement or a lawyer.
            </p>
            <p>
              The stories behind this guide come from real people. A tenant
              lived with black mold under a bathroom sink for eight months
              despite repeated repair requests, and only later discovered the
              mold was making him sick. Another tenant warned a homeowner
              about ceiling water damage a year earlier and was told to
              "just paint over it"; the bathroom ceiling later failed
              completely, drywall falling away. In both cases the problem
              was not a lack of warning. It was a lack of a written record
              and a real repair.
            </p>
          </div>
        </div>
      </section>

      {/* Step 1: written notice */}
      <section className="block alt" aria-labelledby="written-notice">
        <div className="wrap">
          <span className="eyebrow reveal">
            Step 1, before anything else
          </span>
          <h2 id="written-notice" className="reveal">
            Put It in Writing First
          </h2>
          <div className="richtext">
            <p>
              Every source agrees on the first step. A housing lawyer who
              handles these cases advises tenants to put all communications
              in writing, by email or text, and to send a clear written
              notice describing the problem. The Oregon Renter's Handbook
              says the same thing: report mold in writing immediately.
              Verbal requests and phone calls are easy to deny later, and a
              landlord who "won't pick up the call" is a recurring complaint
              in tenant stories.
            </p>
            <p>Your written notice should say:</p>
            <ul>
              <li>
                <strong>Where the mold or water problem is,</strong> room by
                room, with the date you first noticed it.
              </li>
              <li>
                <strong>What caused it, if you know,</strong> such as a leak,
                a dripping pipe, or water coming through the ceiling.
              </li>
              <li>
                <strong>What you are asking for:</strong> an inspection and
                a repair of the moisture problem, not just a wipe-down.
              </li>
              <li>
                <strong>Any health effects you have noticed,</strong> stated
                plainly, with dates.
              </li>
            </ul>
            <p>
              Send it by a method that leaves a record, such as email, and
              keep a copy. That notice is the foundation of everything that
              follows. Without it, a landlord can claim they were never
              told, and most of the options below depend on being able to
              prove they were.
            </p>
          </div>
        </div>
      </section>

      {/* Landlord duties */}
      <section className="block" aria-labelledby="landlord-duties">
        <div className="wrap">
          <span className="eyebrow reveal">Sourced: FindLaw, California tenant-rights guidance</span>
          <h2 id="landlord-duties" className="reveal">
            What Your Landlord Owes You
          </h2>
          <div className="richtext">
            <p>
              Under the warranty of habitability, landlords must keep rental
              properties livable, and that includes keeping them mold-free.
              FindLaw's tenant guidance states that tenants may take legal
              action if mold exposure causes respiratory problems or property
              damage. In California, a landlord is generally responsible for
              fixing the moisture problem behind the mold, and mold from an
              unrepaired leak can breach the implied warranty of
              habitability.
            </p>
            <p>
              The key phrase is "the moisture problem behind the mold."
              Mold is a symptom. The real problem is the water feeding it:
              a leak, a dripping pipe, a roof or ceiling failure, or
              chronic damp. A landlord who cleans the visible mold but
              leaves the leak in place has not fixed the problem, and the
              mold will come back. When you report mold, ask in writing for
              the moisture source to be found and repaired, not just for the
              surface to be cleaned.
            </p>
            <p>
              Tenants have duties too. The Oregon Renter's Handbook notes
              that tenants must ventilate the home, run exhaust fans, and
              keep items from touching walls. Doing those things does not
              excuse a landlord from fixing a leak, but it does keep a
              landlord from blaming the tenant for moisture the tenant
              could have prevented.
            </p>
          </div>
        </div>
      </section>

      {/* Breaking a lease */}
      <section className="block alt" aria-labelledby="break-lease">
        <div className="wrap">
          <span className="eyebrow reveal">Sourced: Florida tenant guidance</span>
          <h2 id="break-lease" className="reveal">
            Can You Break Your Lease Because of Mold?
          </h2>
          <div className="richtext">
            <p>
              This is the single most asked tenant question about mold, and
              the answer is more careful than most people expect. In
              Florida, finding mold does not automatically allow you to
              break a lease or stop paying rent. Tenants must follow the
              legal process, and that process starts with the written notice
              described above.
            </p>
            <p>
              Whether you can end a lease depends on your state, your lease
              terms, and the facts. A mold problem caused by an unrepaired
              leak that breaches the warranty of habitability is a much
              stronger case than a small patch in a bathroom with no leak
              behind it. The pattern across the legal guides is consistent:
              notice first, give the landlord a chance to repair, document
              everything, and only then consider ending the lease, with
              legal advice, through the process your state requires.
            </p>
            <p>
              Do not simply move out and stop paying. Breaking a lease the
              wrong way can leave you liable for the remaining rent, and a
              landlord can pursue that debt. If the home is genuinely
              unlivable, a lawyer or tenant-rights organization can tell
              you whether your state's process allows you to leave, and
              what paperwork you need to do it safely.
            </p>
          </div>
        </div>
      </section>

      {/* Withholding rent */}
      <section className="block" aria-labelledby="withhold-rent">
        <div className="wrap">
          <span className="eyebrow reveal">Varies by state: get advice first</span>
          <h2 id="withhold-rent" className="reveal">
            Can You Withhold Rent?
          </h2>
          <div className="richtext">
            <p>
              In tenant discussions online, withholding rent is one of the
              most common suggestions. Commenters on mold stories regularly
              advise tenants to withhold rent, contact code enforcement, and
              talk to an attorney. But the legal guidance is more cautious.
              The Florida guidance states plainly that finding mold does
              not automatically allow a tenant to stop paying rent.
            </p>
            <p>
              The rules for withholding rent vary by state. Some states
              allow it under specific conditions, such as after written
              notice and a waiting period, and some require the rent to be
              paid into an escrow account rather than simply kept. Others
              do not allow it at all. Stopping payment the wrong way can
              lead to an eviction filing, even when the landlord is the one
              who failed to repair.
            </p>
            <p>
              The safe order is: written notice, documentation, advice
              from a tenant-rights organization or lawyer, and only then a
              rent decision made through your state's process. Never
              withhold rent on the strength of a comment thread.
            </p>
          </div>
        </div>
      </section>

      {/* Painted over mold */}
      <section className="block alt" aria-labelledby="painted-over">
        <div className="wrap">
          <span className="eyebrow reveal">Sourced: TikTok, Atlanta and Miami apartments</span>
          <h2 id="painted-over" className="reveal">
            When the Landlord Paints Over the Mold
          </h2>
          <div className="richtext">
            <p>
              A viral video from a mold inspector documents one of the most
              common landlord cover-ups. A can labeled "Mold Killing
              Primer" does not kill mold. It hides it. In apartments across
              Atlanta and Miami, some landlords and property managers roll
              this primer on walls instead of calling a professional,
              because a can costs about $46 and makes the problem disappear
              visually. The mold is still there, still growing behind that
              fresh coat of paint.
            </p>
            <blockquote className="speakable">
              "You can't primer your way out of a mold problem. If your
              landlord painted over a mold complaint instead of
              investigating it, that's not a fix. That's a cover up."
            </blockquote>
            <p>
              The same pattern shows up in tenant stories. One tenant
              warned a homeowner about ceiling water damage a year earlier
              and was told to "just paint over it." A year later the
              bathroom ceiling failed completely. Painting over mold traps
              moisture behind the coating, lets the growth continue
              unseen, and destroys the evidence of how bad the problem was.
            </p>
            <p>
              If your landlord paints over mold instead of investigating
              it, photograph the painted area, photograph any mold that is
              still visible at the edges, and report it in writing. Note
              the date the painting happened and what was painted over.
              That record matters if you later need code enforcement, a
              lawyer, or a health department inspection to see what was
              hidden.
            </p>
          </div>
        </div>
      </section>

      {/* Health department / code enforcement */}
      <section className="block" aria-labelledby="code-enforcement">
        <div className="wrap">
          <span className="eyebrow reveal">When the landlord will not act</span>
          <h2 id="code-enforcement" className="reveal">
            When to Call the Health Department or Code Enforcement
          </h2>
          <div className="richtext">
            <p>
              When a landlord ignores written notice, the next step
              tenants are most often advised to take is contacting code
              enforcement or the local health department. In one widely
              shared story, a landlord's workers cut a hole in the ceiling
              to deal with leaks and left it open, with a baby living in
              the home. Hundreds of commenters urged the tenant to leave
              immediately and to contact attorneys and code enforcement.
              In another, a family with an infant documented ceiling damage
              covered with plastic sheeting after a leak repair crew
              claimed the job was fixed, and commenters again advised code
              enforcement and tenant-rights help.
            </p>
            <p>
              Code enforcement can inspect the property and order repairs.
              The health department can assess conditions that affect
              health. Neither one is a lawyer, and neither one replaces
              your own written record, but an official inspection creates
              an independent record of the problem and a deadline for the
              landlord to fix it. That record is useful whether the next
              step is a repair, a negotiated move, or a legal claim.
            </p>
            <p>
              Consider calling sooner rather than later when a baby or a
              small child lives in the home, when anyone in the household
              has asthma or breathing problems that are worse at home, or
              when the ceiling, floor, or walls are visibly failing. Those
              are the situations where commenters and lawyers alike say
              the time for waiting is over.
            </p>
          </div>
        </div>
      </section>

      {/* Document everything */}
      <section className="block alt" aria-labelledby="document-everything">
        <div className="wrap">
          <span className="eyebrow reveal">Sourced: Oregon Renter's Handbook</span>
          <h2 id="document-everything" className="reveal">
            Document Everything
          </h2>
          <div className="richtext">
            <p>
              The Oregon Renter's Handbook gives tenants three instructions
              for mold: report it in writing immediately, document it with
              photographs, and keep records of all written communications.
              That is the whole system, and it is the advice that appears
              in nearly every tenant story, including the commenters on a
              viral TikTok story who told the tenant to "get a lawyer and
              continue documenting everything."
            </p>
            <ul>
              <li>
                <strong>Photos, dated:</strong> the mold, the water damage,
                the leak source, and any repair work, including paint or
                primer rolled over a mold complaint. Photograph the same
                spots again over time to show whether the problem is growing
                or returning.
              </li>
              <li>
                <strong>Every written communication:</strong> emails and
                texts to and from the landlord, with dates. Keep your own
                copies, not just the messages on your phone.
              </li>
              <li>
                <strong>Health notes:</strong> who in the household has
                symptoms, when they started, and whether they ease away
                from home. This is the pattern doctors ask about, and it is
                part of the record if a legal claim ever arises.
              </li>
              <li>
                <strong>Costs:</strong> anything you spent because of the
                mold, such as a doctor visit, a hotel stay, or belongings
                you had to throw away, with receipts.
              </li>
            </ul>
            <p>
              Good documentation does two things. It gives code
              enforcement, a lawyer, or a judge facts instead of memories,
              and it protects you if the landlord later claims they were
              never told or that the problem was small. Tenants who
              document from day one are the ones whose stories end with a
              repair, a settlement, or a clean exit. Tenants who rely on
              phone calls and memory are the ones still arguing about what
              was said.
            </p>
          </div>
        </div>
      </section>

      {/* When to talk to a lawyer */}
      <section className="block" aria-labelledby="talk-to-lawyer">
        <div className="wrap">
          <span className="eyebrow reveal">The escalation point</span>
          <h2 id="talk-to-lawyer" className="reveal">
            When to Talk to a Lawyer
          </h2>
          <div className="richtext">
            <p>
              FindLaw's guidance states that tenants may take legal action
              if mold exposure causes respiratory problems or property
              damage. In practice, the moment to get legal advice is when
              written notice and a reasonable wait have produced no repair,
              when the landlord has painted over the problem instead of
              fixing it, when anyone in the household is sick in a way
              that tracks the home, or when you are considering breaking
              your lease or withholding rent.
            </p>
            <p>
              Many tenant-rights organizations offer free advice, and some
              housing lawyers offer free initial consultations. Bring your
              written notice, your photos, and your communication records.
              A lawyer can tell you what your state's process actually
              requires, which is the one thing no guide, including this
              one, can tell you for your specific situation.
            </p>
            <p>
              If you are a renter in Ohio, our{" "}
              <Link href="/tools/landlord-letter/">
                landlord letter tool
              </Link>{" "}
              generates a formal mold complaint letter citing Ohio Revised
              Code §5321.04, ready to print in about two minutes. It is a
              starting point for the written notice this page keeps
              coming back to, not a substitute for legal advice.
            </p>
          </div>
        </div>
      </section>

      <Faq items={FAQS} heading="Tenant Rights and Mold: Quick Answers" />

      <CtaBand
        title="Mold in your rental? Get it inspected and documented."
        sub="Free inspection with written findings and photos: the record your landlord, code enforcement, and your lawyer will all want to see."
      />
    </>
  );
}
