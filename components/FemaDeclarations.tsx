"use client";

import { useEffect, useState } from "react";

type FemaDeclaration = {
  disasterNumber: number;
  state: string;
  declarationType: string;
  declarationDate: string;
  incidentType: string;
  declarationTitle: string;
  femaDeclarationString: string;
};

type ApiResult =
  | { ok: true; declarations: FemaDeclaration[] }
  | { ok: false; error: string };

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Recent FEMA disaster declarations, fed by /api/fema.
 * On any failure (route down, FEMA down, bad payload) it shows a plain
 * fallback message. It never invents or hard-codes declaration data.
 */
export function FemaDeclarations() {
  const [declarations, setDeclarations] = useState<FemaDeclaration[] | null>(
    null,
  );
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/fema")
      .then((res) => res.json() as Promise<ApiResult>)
      .then((data) => {
        if (cancelled) return;
        if (data.ok && Array.isArray(data.declarations)) {
          setDeclarations(data.declarations);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="block" aria-labelledby="fema-h">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <h2 id="fema-h">Recent FEMA disaster declarations</h2>
        <p style={{ color: "var(--muted)" }}>
          The latest disaster declarations from FEMA, the Federal Emergency
          Management Agency. If a storm, flood, or fire hit your area, check
          whether a declaration is in place, then start the 24 to 48 hour
          mold checklist on the county page above.
        </p>
        {failed ? (
          <p style={{ color: "var(--muted)" }}>
            FEMA declaration data is unavailable right now. Please check back
            later, or visit fema.gov for the latest declarations.
          </p>
        ) : declarations === null ? (
          <p style={{ color: "var(--muted)" }}>
            Loading recent declarations from FEMA.
          </p>
        ) : declarations.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>
            No recent FEMA disaster declarations were returned. Please visit
            fema.gov for the latest declarations.
          </p>
        ) : (
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "20px 0 0",
              display: "grid",
              gap: 12,
            }}
          >
            {declarations.map((d) => (
              <li
                key={d.femaDeclarationString || d.disasterNumber}
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius)",
                  padding: "16px 20px",
                }}
              >
                <strong style={{ color: "var(--ink)" }}>
                  {d.incidentType || d.declarationTitle}
                  {d.state ? ` (${d.state})` : ""}
                </strong>
                <span
                  style={{
                    display: "block",
                    color: "var(--muted)",
                    fontSize: 14,
                    marginTop: 4,
                  }}
                >
                  {d.declarationTitle
                    ? `${d.declarationTitle} · `
                    : ""}
                  {formatDate(d.declarationDate)}
                  {d.femaDeclarationString
                    ? ` · ${d.femaDeclarationString}`
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 16 }}>
          Source: FEMA Open Data (fema.gov).
        </p>
      </div>
    </section>
  );
}
