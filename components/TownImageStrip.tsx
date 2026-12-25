import Link from "next/link";
import { Icon } from "./icons";

/**
 * TownImageStrip, before/after photo strip for Dayton town hub pages.
 * AI-generated illustrations, honestly labeled. Links go to the Dayton
 * service pages (there are no per-town service URLs).
 */
const IMAGES = [
  {
    src: "/images/before-after/attic-before-after.webp",
    alt: "AI-generated illustration of attic mold remediation, before and after: mold-stained rafters and sagging insulation on the left, clean wood and fresh insulation on the right.",
    name: "Attic Mold Removal",
    href: "/ohio/dayton/attic-mold-removal/",
  },
  {
    src: "/images/before-after/basement-before-after.webp",
    alt: "AI-generated illustration of basement mold remediation, before and after: black mold on concrete block walls and a wet floor on the left, clean dry walls and floor on the right.",
    name: "Basement Mold Removal",
    href: "/ohio/dayton/basement-mold-removal/",
  },
  {
    src: "/images/before-after/crawlspace-before-after.webp",
    alt: "AI-generated illustration of crawl space mold remediation, before and after: moldy floor joists and torn insulation on the left, clean encapsulated crawl space with vapor barrier and dehumidifier on the right.",
    name: "Crawl Space Mold Remediation",
    href: "/ohio/dayton/crawl-space-mold-remediation/",
  },
];

export function TownImageStrip() {
  return (
    <section className="block" aria-labelledby="see-work-h">
      <div className="wrap">
        <span className="eyebrow reveal">What The Work Looks Like</span>
        <h2 id="see-work-h" className="reveal">
          See The Difference Remediation Makes
        </h2>
        <p className="reveal">
          AI-generated illustrations of the three most common jobs. These
          are illustrative images (not photos of partner jobs), so you know
          what proper remediation looks like.
        </p>
        <div className="grid cols-3" style={{ marginTop: 26 }}>
          {IMAGES.map((img) => (
            <figure key={img.src} className="reveal" style={{ margin: 0 }}>
              <Link href={img.href}>
                <img
                  src={img.src}
                  alt={img.alt}
                  width={1920}
                  height={1280}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "var(--radius)",
                    display: "block",
                  }}
                />
              </Link>
              <figcaption style={{ marginTop: 10 }}>
                <Link className="more" href={img.href}>
                  {img.name} <Icon name="arrow" />
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="reveal" style={{ marginTop: 14 }}>
          <span className="src-note">
            Source: AI-generated illustrations, not photos of real jobs.
          </span>
        </p>
      </div>
    </section>
  );
}
