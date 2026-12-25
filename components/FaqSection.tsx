import { JsonLd, faqJsonLd } from "@/lib/schema";
import { FaqAccordion } from "@/components/FaqAccordion";

/**
 * Visible FAQ + matching FAQPage schema (41-rules rule 11: FAQ schema is
 * compulsory and must match the visible FAQ count exactly). One component
 * renders both from the same items so they can never drift apart.
 */
export function FaqSection({
  heading,
  items,
}: {
  heading: string;
  items: { q: string; aHtml: string }[];
}) {
  return (
    <section className="block alt" aria-labelledby="faq-h">
      <div className="wrap">
        <JsonLd data={faqJsonLd(items)} />
        <span className="eyebrow reveal">Questions, Answered</span>
        <h2 id="faq-h" className="reveal">
          {heading}
        </h2>
        <div className="reveal" style={{ marginTop: 24, maxWidth: 860 }}>
          <FaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}
