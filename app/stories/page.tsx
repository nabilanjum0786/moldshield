import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HubHero } from "@/components/hub";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: `Dayton Mold Stories`,
  description:
    "Dayton, Ohio mold stories: the 2019 tornadoes, the 1913 flood, and why Miami Valley homes keep growing mold.",
  alternates: { canonical: `${siteConfig.siteUrl}/stories/` },
};

const STORIES = [
  {
    slug: "tornado-mold-dayton",
    name: "2019 Tornadoes and Mold in Dayton Attics",
    blurb:
      "How the Memorial Day 2019 tornadoes opened roofs across the Miami Valley, and why attic mold followed.",
  },
  {
    slug: "dayton-flood-history",
    name: "Why Dayton Basements Flood",
    blurb:
      "From the 1913 flood to today: the rivers, levees and aging drainage behind Dayton's wet basements.",
  },
];

export default function StoriesIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Stories" }]} />
      <HubHero
        h1="Dayton Mold Stories"
        answer="The local history behind Dayton's mold problems: storms, floods and the housing stock they left behind."
      />
      <section className="block" aria-labelledby="stories-h">
        <div className="wrap">
          <h2 id="stories-h" className="reveal" style={{ marginBottom: 24 }}>
            All Stories
          </h2>
          <div className="grid cols-2">
            {STORIES.map((s, i) => (
              <div
                key={s.slug}
                className="card reveal"
                {...(i % 2 > 0 ? { "data-delay": "1" } : {})}
              >
                <h3>{s.name}</h3>
                <p>{s.blurb}</p>
                <Link className="more" href={`/stories/${s.slug}/`}>
                  Read the story <Icon name="arrow" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection heading="Dayton Mold Stories: FAQ" items={[{ q: "Why does Dayton history matter for mold?", aHtml: "Floods, tornadoes and an older housing stock decide where moisture hides today. The stories explain the patterns inspectors still find." },{ q: "Which areas do you serve?", aHtml: "Dayton, Ohio and surrounding Miami Valley communities, including Kettering, Beavercreek, Huber Heights, Centerville, Fairborn, Springboro, Troy, Piqua, Xenia and Sidney." },{ q: "What does the Mold Self-Inspection Checklist cover?", aHtml: "It is a room-by-room guide you work through yourself to map visible growth and moisture signs before deciding on next steps. A professional inspection by a certified local specialist is a separate, paid service." }]} />
    </>
  );
}
