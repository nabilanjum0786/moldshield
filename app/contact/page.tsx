import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Icon } from "@/components/icons";
import { JsonLd, speakableSchema } from "@/lib/schema";

export const metadata: Metadata = {
 title: `Contact Us`,
 description:
 "Contact our mold remediation team: phone line, inspection booking, and emergency response for water damage and visible mold.",
 alternates: { canonical: `${siteConfig.siteUrl}/contact/` },
};

export default function ContactPage() {
 const url = `${siteConfig.siteUrl}/contact/`;
 return (
 <>
 <JsonLd
 data={[speakableSchema({ url, cssSelectors: [".speakable"] })]}
 />
 <Breadcrumbs
 items={[{ name: "Home", href: "/" }, { name: "Contact Us" }]}
 />

 <HubHero
 h1="Contact Us"
 answer={`The fastest way to reach us is the phone: ${siteConfig.hours}. For non-urgent questions, send a message and we'll respond within one business day. Every inquiry starts with a conversation, never a sales pitch.`}
 />

 <section className="block" aria-label="Contact options">
 <div className="wrap">
 <div className="grid cols-2" style={{ marginTop: 8 }}>
 <div
 className="card reveal"
 style={{
 textAlign: "center",
 borderColor: "var(--brand)",
 borderWidth: 2,
 }}
 >
 <p
 style={{
 fontSize: 12,
 fontWeight: 800,
 letterSpacing: 2.5,
 textTransform: "uppercase",
 color: "var(--brand-dark)",
 }}
 >
 {siteConfig.hours}
 </p>
 <a
 href={siteConfig.phoneHref}
 style={{
 marginTop: 12,
 display: "inline-flex",
 alignItems: "center",
 gap: 10,
 fontSize: 30,
 fontWeight: 800,
 color: "var(--ink)",
 textDecoration: "none",
 }}
 >
 <Icon name="phone" />
 {siteConfig.phoneDisplay}
 </a>
 <p style={{ marginTop: 12, color: "var(--muted)" }}>
 Emergency? Active leak, visible mold spreading, real-estate
 deadline, call now, we prioritize prompt.
 </p>
 </div>
 <div className="card reveal" data-delay="1">
 <h3>Book an inspection</h3>
 <p>
 Call the number and mention &ldquo;inspection&rdquo;,
 we&apos;ll schedule a certified inspector to visit, map
 moisture, and leave written findings with photos. No
 obligation, no pressure.
 </p>
 <Link
 className="more"
 href="/services/mold-inspection-testing/"
 >
 What the inspection includes <Icon name="arrow" />
 </Link>
 </div>
 </div>

 <div
 className="card reveal"
 style={{ marginTop: 20, background: "var(--paper)" }}
 >
 <h3>Service Area</h3>
 <p>
 Currently serving Dayton, Ohio and surrounding Miami Valley
 communities,{" "}
 <Link href="/ohio/dayton/">
 see all 10 towns we cover <Icon name="arrow" />
 </Link>
 </p>
 </div>
 </div>
 </section>
      <FaqSection heading="Contact: FAQ" items={[{ q: "What does the Mold Self-Inspection Checklist cover?", aHtml: "It is a room-by-room guide you work through yourself to map visible growth and moisture signs before deciding on next steps. A professional inspection by a certified local specialist is a separate, paid service." },{ q: "Which areas do you serve?", aHtml: "Dayton, Ohio and surrounding Miami Valley communities, including Kettering, Beavercreek, Huber Heights, Centerville, Fairborn, Springboro, Troy, Piqua, Xenia and Sidney." },{ q: "How do I book a professional inspection?", aHtml: "Call the number on this page. A certified local specialist confirms the inspection fee and scope before the visit, then gives you written findings and a quote." }]} />
 </>
 );
}
