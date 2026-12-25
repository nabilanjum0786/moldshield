#!/usr/bin/env python3
"""Regenerate public/downloads/mold-removal-checklist.pdf.

Title: "Mold Self-Inspection Checklist" (owner decision 2026-12-25:
the word for a no-cost offer stays out of the checklist headline and
body, per Lead Smart publisher compliance). Content mirrors
components/checklist-data.ts (31 checks, 8 rooms, EPA guidance).
Phone is read from lib/site-config.ts so the config stays the single
source; never hard-code a number here.

Requires reportlab:  pip install reportlab
Run from repo root:   python3 scripts/generate-checklist-pdf.py
"""
import re
from pathlib import Path

from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "downloads" / "mold-removal-checklist.pdf"

config = (ROOT / "lib" / "site-config.ts").read_text()
phone = re.search(r'phoneDisplay:\s*"([^"]+)"', config).group(1)

# Mirrors components/checklist-data.ts CHECKLIST_ROOMS.
ROOMS = [
    ("Attic", [
        "Dark staining on roof sheathing or rafters, especially around nail tips (condensation rusts nails first)",
        "Damp spots around vents, chimneys, or bath-fan terminations: fans must vent OUTSIDE, never into the attic",
        "Musty odor on a warm day (heat amplifies it)",
        "Frost or condensation on the underside of the roof deck in cold weather",
        "Damp, compressed, or displaced insulation (wet insulation = ongoing moisture)",
    ]),
    ("Basement", [
        "White crusty mineral deposits where wall meets floor (efflorescence, not mold itself, but where water goes, mold follows)",
        'Musty / earthy "old basement" smell',
        "Peeling paint, water stains, or warped paneling",
        "Dampness behind stored items and under stairs (mold hides where air doesn't move)",
        "Dehumidifier running? Indoor humidity should stay under 60% (EPA: ideal 30-50%)",
    ]),
    ("Crawl space", [
        "Standing water or muddy soil after rain",
        "Dark staining or fuzzy growth on floor joists",
        "Vapor barrier torn, displaced, or missing entirely",
        "Musty air rising from the access hatch into the house",
    ]),
    ("Bathrooms", [
        "Black spotting along tub/shower caulk lines",
        "Ceiling staining above the shower (fan undersized, or never switched on?)",
        "Exhaust fan vents fully outside and runs 20+ minutes after showers",
        "Damp cabinet floor or musty odor under sinks",
    ]),
    ("Kitchen", [
        "Damp cabinet base, slow drips, or musty smell under the sink",
        "Moisture behind/around the dishwasher and fridge (supply lines, ice maker)",
        "Condensation staining on window sills",
    ]),
    ("Laundry room", [
        "Dryer venting fully outside, not into the attic or crawl space",
        "Washer hoses and drain without slow leaks",
        "Lint + moisture buildup around the dryer (mold food + water)",
    ]),
    ("HVAC system", [
        "Standing water or slime in the AC drain pan / drain line",
        "Musty odor from vents when the system kicks on",
        "Clogged filter (poor airflow + trapped moisture)",
        "If you suspect mold INSIDE ductwork: do NOT run the system to test it. Call a professional. Disturbing HVAC mold spreads spores through the whole house.",
    ]),
    ("Exterior & drainage", [
        "Gutters discharging at least 6 ft from the foundation; grading slopes AWAY from the house",
        "Splash-back staining on siding near the ground",
        "Clogged gutters or downspouts (fall leaves, then winter ice dams, then spring leaks)",
    ]),
]

title = ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=18, leading=22)
h2 = ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=13, leading=16,
                    spaceBefore=14, spaceAfter=4)
body = ParagraphStyle("body", fontName="Helvetica", fontSize=10.5, leading=15)
item = ParagraphStyle("item", parent=body, leftIndent=18, firstLineIndent=-18,
                      spaceAfter=3)

story = [
    Paragraph("MoldMelt: Mold Self-Inspection Checklist", title),
    Spacer(1, 8),
    Paragraph(
        "Check your own home room by room: 31 checks across 8 rooms, "
        "built from EPA guidance. This is a self-inspection guide you "
        "do yourself, not a professional inspection. A professional "
        "inspection by a certified local specialist is a separate, "
        "paid service.", body),
]
for room, items in ROOMS:
    story.append(Paragraph(room, h2))
    for it in items:
        story.append(Paragraph("[ ]&nbsp;&nbsp;" + it, item))

story += [
    Paragraph("When to call a professional", h2),
    Paragraph(
        "Growth over about 10 sq ft (EPA homeowner guidance), mold in "
        "walls or HVAC ducts, sewage or flood water, health concerns "
        "at home, or mold that keeps coming back.", body),
    Spacer(1, 10),
    Paragraph(
        "MoldMelt connects homeowners with certified local mold "
        "specialists serving the Dayton, Ohio area.", body),
    Spacer(1, 6),
    Paragraph(f"Call {phone} to book a professional inspection.", body),
]

doc = SimpleDocTemplate(str(OUT), pagesize=LETTER,
                        leftMargin=0.75 * inch, rightMargin=0.75 * inch,
                        topMargin=0.75 * inch, bottomMargin=0.75 * inch,
                        title="Mold Self-Inspection Checklist",
                        author="MoldMelt")
doc.build(story)
print(f"Wrote {OUT} ({sum(len(i) for _, i in ROOMS)} checks, phone {phone})")
