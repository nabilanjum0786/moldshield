import { NextResponse } from "next/server";

/**
 * GET /api/fema: recent FEMA disaster declarations.
 *
 * Pulls the public FEMA Open Data API (no key required):
 *   https://www.fema.gov/api/open/v2/DisasterDeclarationsSummaries
 * Returns the 10 most recent declarations, deduplicated by disaster
 * number (the FEMA feed repeats one row per affected area).
 *
 * Response: { ok: true, declarations: FemaDeclaration[] }
 * On upstream failure: { ok: false, error: "fema-unavailable" } (502).
 * The storm hub shows a fallback message in that case; nothing is faked.
 */

export type FemaDeclaration = {
  disasterNumber: number;
  state: string;
  declarationType: string;
  declarationDate: string;
  incidentType: string;
  declarationTitle: string;
  femaDeclarationString: string;
};

type FemaRow = {
  disasterNumber?: number;
  state?: string;
  declarationType?: string;
  declarationDate?: string;
  incidentType?: string;
  declarationTitle?: string;
  femaDeclarationString?: string;
};

const FEMA_URL =
  "https://www.fema.gov/api/open/v2/DisasterDeclarationsSummaries" +
  "?$top=50&$orderby=declarationDate%20desc" +
  "&$select=disasterNumber,state,declarationType,declarationDate," +
  "incidentType,declarationTitle,femaDeclarationString";

export async function GET() {
  let res: Response;
  try {
    res = await fetch(FEMA_URL, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });
  } catch (err) {
    console.error("[fema] fetch failed", err);
    return NextResponse.json(
      { ok: false, error: "fema-unavailable" },
      { status: 502 },
    );
  }

  if (!res.ok) {
    console.error("[fema] upstream status", res.status);
    return NextResponse.json(
      { ok: false, error: "fema-unavailable" },
      { status: 502 },
    );
  }

  let data: { DisasterDeclarationsSummaries?: FemaRow[] };
  try {
    data = (await res.json()) as typeof data;
  } catch (err) {
    console.error("[fema] bad JSON from upstream", err);
    return NextResponse.json(
      { ok: false, error: "fema-unavailable" },
      { status: 502 },
    );
  }

  const rows = Array.isArray(data.DisasterDeclarationsSummaries)
    ? data.DisasterDeclarationsSummaries
    : [];

  // One row per affected area in the feed; keep the first row per disaster.
  const seen = new Set<number>();
  const declarations: FemaDeclaration[] = [];
  for (const row of rows) {
    if (
      typeof row.disasterNumber !== "number" ||
      typeof row.declarationDate !== "string" ||
      seen.has(row.disasterNumber)
    ) {
      continue;
    }
    seen.add(row.disasterNumber);
    declarations.push({
      disasterNumber: row.disasterNumber,
      state: row.state ?? "",
      declarationType: row.declarationType ?? "",
      declarationDate: row.declarationDate,
      incidentType: row.incidentType ?? "",
      declarationTitle: row.declarationTitle ?? "",
      femaDeclarationString: row.femaDeclarationString ?? "",
    });
    if (declarations.length >= 10) break;
  }

  return NextResponse.json({ ok: true, declarations });
}
