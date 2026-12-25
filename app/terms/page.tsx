import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: `Terms of Service`,
  description: `Terms for using ${siteConfig.brandName}: how inspections, quotes, partner contractors and educational mold content on this site work.`,
  alternates: { canonical: `${siteConfig.siteUrl}/terms/` },
};

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Terms of Service" }]}
      />
      <section className="block" aria-labelledby="tos-h">
        <div className="wrap">
          <div className="richtext" style={{ maxWidth: 780 }}>
            <h1 id="tos-h">Terms of Service</h1>
            <p>
              By using this website, you agree to these terms. {siteConfig.brandName}{" "}
              connects homeowners in the Dayton, Ohio area with certified
              local mold specialists. Inspection and remediation work is
              performed by the partner contractor under a written scope and
              quote agreed with you before work begins.
            </p>
            <h3>Estimates</h3>
            <p>
              The cost estimator on this site provides approximate ranges
              based on published 2026 national data. It is not a quote. Your
              inspection visit produces the exact written quote.
            </p>
            <h3>Health information</h3>
            <p>
              Content on this site is educational and cites its sources (EPA,
              CDC, and others). It is not medical advice. Consult a qualified
              professional for diagnosis or treatment.
            </p>
            <h3>Contact</h3>
            <p>
              Questions about these terms? Call{" "}
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
