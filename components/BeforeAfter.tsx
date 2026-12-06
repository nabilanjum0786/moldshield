import { Carousel } from "./Carousel";

/**
 * Before/after gallery (§18b) — AI-GENERATED illustrations, honestly labeled.
 * These are NOT photos of real jobs and are NEVER presented as our work.
 * Mandatory caption template:
 * "Example of professional mold remediation — illustrative image, not our work."
 * Source note names them as AI-generated illustrations.
 * If licensed/CC real photos are ever placed instead, restore the
 * "Drop licensed/CC before/after pair here" wording and attribution.
 */
const SLOTS = [
  {
    src: "/images/before-after/attic-before-after.webp",
    alt: "AI-generated illustration of attic mold remediation, before and after: mold-stained rafters and sagging insulation on the left, clean wood and fresh insulation on the right.",
    area: "attic remediation",
  },
  {
    src: "/images/before-after/basement-before-after.webp",
    alt: "AI-generated illustration of basement mold remediation, before and after: black mold on concrete block walls and a wet floor on the left, clean dry walls and floor on the right.",
    area: "basement remediation",
  },
  {
    src: "/images/before-after/crawlspace-before-after.webp",
    alt: "AI-generated illustration of crawl space mold remediation, before and after: moldy floor joists and torn insulation on the left, clean encapsulated crawl space with vapor barrier and dehumidifier on the right.",
    area: "crawl space remediation",
  },
];

export function BeforeAfter() {
  return (
    <section className="block" aria-labelledby="ba-h">
      <div className="wrap">
        <span className="eyebrow reveal">What Remediation Looks Like</span>
        <h2 id="ba-h" className="reveal">
          Before &amp; After: Real Remediation Work
        </h2>
        <p className="lede reveal">
          Illustrative examples of professional mold remediation. These photos
          show work done by others and are <strong>not our jobs</strong> —
          they&apos;re here so you know what proper remediation looks like.
        </p>
        <Carousel label="Before and after gallery" className="ba-slider">
          {SLOTS.map((s) => (
            <figure key={s.src} className="ba-slide" style={{ margin: 0 }}>
              <div className="ba-frame ba-photo">
                <img
                  src={s.src}
                  alt={s.alt}
                  width={1920}
                  height={1280}
                  loading="lazy"
                />
                <span className="ba-tag before">BEFORE</span>
                <span className="ba-tag after">AFTER</span>
              </div>
              <figcaption className="ba-cap">
                <strong>
                  Example of professional mold remediation — illustrative
                  image, not our work.
                </strong>
                <br />
                <span className="src-note">
                  Source: AI-generated illustration of {s.area}, not a photo
                  of a real job.
                </span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
