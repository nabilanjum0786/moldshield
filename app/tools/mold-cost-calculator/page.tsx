import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import { CostEstimator } from "@/components/CostEstimator";
import { Faq } from "@/components/content";
import { JsonLd, faqPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `Mold Removal Cost Calculator | MoldMelt`,
  description:
    "Pick the room and severity for a ballpark mold removal cost from published 2026 national ranges. Free, no signup. Your exact price comes from a free inspection.",
  alternates: { canonical: `${siteConfig.siteUrl}/tools/mold-cost-calculator/` },
};

const FAQS = [
  {
    question: "How much does mold removal cost?",
    answer:
      "Most homeowners pay $1,500 to $3,500 for a typical remediation, with small contained jobs starting around $500 and large multi-room projects reaching $3,500 to $8,000 or more. Whole-house contamination after major water damage can run $10,000 to $30,000. Your free inspection produces an exact written quote. These ranges reflect what most customers actually pay.",
  },
  {
    question: "What does the cost estimator on this site use?",
    answer:
      "The estimator uses published 2026 HomeAdvisor national ranges by area and severity: attic $1,000 to $4,000, basement $500 to $3,000, bathroom $500 to $1,000, crawl space $500 to $2,000, behind drywall $1,000 to $20,000, HVAC $3,000 to $10,000, whole house $10,000 to $30,000. Pick your area and severity and it returns a ballpark range. It is an estimate only. Your free inspection gives the exact written quote.",
  },
  {
    question: "Can I get an exact price without an inspection?",
    answer:
      "No, and be wary of anyone who offers one. An exact price requires knowing the area, the extent, the materials involved, and the moisture source, and none of that can be determined from a phone description. The free inspection exists precisely for this: a certified inspector maps everything and hands you one fixed written quote. Until then, the ranges on this page are the honest answer.",
  },
];

export default function MoldCostCalculatorPage() {
  return (
    <>
      <JsonLd data={[faqPageSchema(FAQS)]} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Free Tools", href: "/tools/" },
          { name: "Mold Removal Cost Calculator" },
        ]}
      />

      <section className="block" aria-labelledby="cost-calc-h">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <p className="eyebrow">Free tool</p>
          <h1 id="cost-calc-h" style={{ marginBottom: 8 }}>
            Mold Removal Cost Calculator
          </h1>
          <p className="lede">
            A real quote takes an inspection, but a ballpark takes 30
            seconds. Pick the room, pick how bad it looks, and the estimator
            returns a range from published 2026 national data. Use it to
            budget, not to buy: your exact price comes from the free
            inspection, as one fixed written quote.
          </p>

          <div style={{ marginTop: 24 }}>
            <CostEstimator />
          </div>

          <section aria-label="What moves a job inside its range" style={{ marginTop: 28 }}>
            <h2 style={{ fontSize: 24 }}>What moves a job inside its range</h2>
            <p>
              The wide ranges are honest: a small surface patch and a
              whole-house contamination are both mold removal but share
              almost nothing else. Size, finished versus unfinished
              surfaces, accessibility, and the moisture fix explain where
              any given job lands in its range. A low quote that skips
              containment or clearance testing is not cheaper. It is
              incomplete, so compare quotes line by line: containment,
              removal, treatment, moisture fix, and clearance testing
              should each appear as its own line, with one fixed total.
            </p>
            <p>
              For the full room-by-room breakdown behind these ranges, see
              the{" "}
              <Link className="more" href="/services/mold-removal-cost/">
                mold removal cost guide
                <Icon name="arrow" />
              </Link>
              . And when you have a quote in hand, run it through the{" "}
              <Link className="more" href="/tools/quote-checker/">
                Remediation Quote Checker
                <Icon name="arrow" />
              </Link>{" "}
              before you sign anything.
            </p>
          </section>
        </div>
      </section>

      <Faq items={FAQS} heading="Mold Removal Cost Calculator: Quick Answers" />

      <CtaBand
        title="Ballpark in hand? Get the exact number free"
        sub="A certified inspector maps the mold and the moisture, then hands you one fixed written quote. Free, no obligation, valid for 30 days."
      />
    </>
  );
}
