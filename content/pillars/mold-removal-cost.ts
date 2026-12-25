import type { PillarContent } from "../blocks";

/**
 * PILLAR 7/7, Mold Removal Cost.
 * Every figure on this page is already published elsewhere on this site:
 * the CostEstimator's 2026 HomeAdvisor national ranges and the per-area
 * tables from the five service pillars. Nothing new is priced here.
 * Where no site figure exists, the answer is "inspection, written
 * quote", never an invented number.
 */
export const moldRemovalCost: PillarContent = {
  slug: "mold-removal-cost",
  name: "Mold Removal Cost",
  metaTitle: "Mold Removal Cost (2026): By Room & Size",
  metaDescription:
    "What mold removal costs in 2026: published national ranges by room and job size, what drives the price, and how to read a quote. Inspection.",
  heroAnswer:
    "Mold removal cost depends on three things: where the mold is, how big the affected area is, and whether the moisture source needs fixing too. Most U.S. homeowners pay $1,500 to $3,500 for a typical remediation, with small contained jobs from $500 and whole-house projects reaching $10,000 to $30,000. The ranges on this page come from published 2026 national data. Your inspection turns them into one fixed written quote for your home.",
  areaServed: ["Ohio", "Dayton"],

  blocks: [
    { type: "h2", text: "Mold Removal Cost by Area" },
    {
      type: "p",
      text: "The fastest way to budget is by room. These are the 2026 HomeAdvisor national ranges published in the MoldMelt cost estimator, the same ranges partner specialists build quotes from:",
    },
    {
      type: "table",
      caption: "Mold remediation cost by area (2026 HomeAdvisor national ranges)",
      head: ["Area", "Typical Range", "What drives it"],
      rows: [
        ["Attic", "$1,000 – $4,000", "Size, insulation replacement, vent rerouting"],
        ["Basement", "$500 – $3,000", "Finished vs unfinished, sump and drainage work"],
        ["Bathroom", "$500 – $1,000", "Small area; tile and grout usually cleanable"],
        ["Crawl space", "$500 – $2,000", "Access height, standing water, encapsulation"],
        ["Behind drywall / walls", "$1,000 – $20,000", "Hidden spread; demo and rebuild drive the range"],
        ["HVAC system", "$3,000 – $10,000", "Duct cleaning vs full system remediation"],
        ["Whole house", "$10,000 – $30,000", "Severe water damage; structural dry-out and rebuild"],
      ],
    },
    {
      type: "p",
      text: "The wide ranges are honest: a 50-square-foot surface patch and a whole-house contamination are both 'mold removal' but share almost nothing else. The three cost drivers below explain where any given job lands in its range.",
    },
    { type: "h2", text: "What Drives the Price Up or Down" },
    {
      type: "list",
      items: [
        "Size of the affected area: the single biggest driver. Under 10 square feet is a small contained job; over 100 square feet means full containment and multi-day work.",
        "Finished vs unfinished: drywall, insulation, and carpet are porous and must be cut out and replaced; bare concrete and wood are cleaned in place. A finished basement costs multiples of an unfinished one for the same mold.",
        "Accessibility: the same square footage costs far more inside a 2-foot crawl space than on an open basement wall, because labor time multiplies.",
        "The moisture fix: remediation without fixing the water source is a temporary cleanup. Sump pumps, drainage, encapsulation, and vent rerouting are quoted as separate line items so you see exactly what they cost.",
        "Structural damage: soft joists, rotted subfloor, or sheathing replacement turns a remediation job into a remediation-plus-repair job.",
        "Clearance testing: independent third-party verification after the job, typically $150 to $500, is the cheapest insurance that the work actually held.",
      ],
    },
    { type: "h2", text: "Mold Remediation Cost by Room: Detailed Ranges" },
    {
      type: "p",
      text: "The detailed tables from the MoldMelt service pages, collected in one place. Every figure below already appears on its room's page. Nothing here is new pricing.",
    },
    { type: "h3", text: "Attic mold removal cost" },
    {
      type: "table",
      caption: "Typical attic mold remediation pricing",
      head: ["Service", "Typical Range", "Notes"],
      rows: [
        ["Inspection & moisture mapping", "Fee confirmed when you book", "Written findings + photos; credited toward any work"],
        ["Small area (under 100 sq ft)", "$800 – $1,500", "Localized sheathing treatment"],
        ["Moderate attic (100–500 sq ft)", "$1,500 – $3,500", "Most common job size"],
        ["Whole-attic remediation", "$3,500 – $7,000+", "Full insulation removal + treatment"],
        ["Blown-in insulation replacement", "$1.50 – $3.50 / sq ft", "Added after remediation"],
        ["Bath vent reroute to exterior", "$300 – $600", "Per vent; fixes the #1 cause"],
      ],
    },
    { type: "h3", text: "Basement mold removal cost" },
    {
      type: "table",
      caption: "Typical basement mold remediation pricing",
      head: ["Service", "Typical Range", "Notes"],
      rows: [
        ["Inspection & moisture mapping", "Fee confirmed when you book", "Written findings + photos; credited toward any work"],
        ["Small area (under 25 sq ft), unfinished", "$500 – $1,500", "Surface treatment, minimal containment"],
        ["Moderate area (25–100 sq ft)", "$1,500 – $3,500", "Most common job size"],
        ["Large area (100+ sq ft)", "$3,500 – $6,000", "Extensive containment, joist treatment"],
        ["Finished basement (drywall/flooring removal)", "$3,000 – $10,000+", "Demo, disposal, and material replacement"],
        ["Sump pump installation", "$1,000 – $2,500", "Battery backup adds $150 – $350"],
        ["Interior French drain system", "$3,000 – $7,000", "Roughly $50–$90 per linear foot, full perimeter"],
      ],
    },
    { type: "h3", text: "Crawl space mold removal cost" },
    {
      type: "table",
      caption: "Typical crawl space mold remediation pricing",
      head: ["Service", "Typical Range", "Notes"],
      rows: [
        ["Inspection & moisture mapping", "Fee confirmed when you book", "Written findings + photos; credited toward any work"],
        ["Localized remediation (under 100 sq ft)", "$500 – $1,500", "Surface treatment on joists and subfloor"],
        ["Full crawl space remediation", "$2,000 – $6,000", "HEPA + antimicrobial; most common job size"],
        ["Vapor barrier (20-mil, sealed)", "$1,500 – $4,000", "Size-dependent; 12–20 mil recommended"],
        ["Full encapsulation system", "$5,000 – $15,000", "Barrier + sealed vents + dehumidifier"],
        ["Crawl space dehumidifier (installed)", "$800 – $2,000", "Properly sized unit with continuous drain"],
        ["Sump pump + interior drainage", "$1,000 – $2,500", "Where standing water is present"],
      ],
    },
    { type: "h3", text: "Black mold removal cost" },
    {
      type: "table",
      caption: "Typical black mold remediation pricing (U.S. ranges)",
      head: ["Service", "Typical Range", "Notes"],
      rows: [
        ["Visual inspection & moisture mapping", "Fee confirmed when you book", "Written findings + photos"],
        ["Inspection with air/surface sampling", "$300 – $800", "2–4 samples, accredited lab"],
        ["Small remediation (under 10 sq ft)", "$500 – $1,500", "Contained, localized growth"],
        ["Moderate remediation (10–100 sq ft)", "$1,500 – $3,500", "Most common job size"],
        ["Large / multi-room remediation", "$3,500 – $8,000+", "Full containment, negative air"],
        ["Whole-house (severe water damage)", "$10,000 – $30,000", "Structural dry-out + rebuild"],
        ["Drywall removal & replacement", "$1,000 – $2,900", "Per affected area"],
        ["Post-remediation clearance testing", "$150 – $500", "Independent third-party verification"],
      ],
    },
    { type: "h3", text: "Mold inspection and testing cost" },
    {
      type: "table",
      caption: "Typical U.S. mold inspection & testing pricing (industry ranges; your written quote is fixed before any work)",
      head: ["Service", "Typical Range", "Notes"],
      rows: [
        ["Visual inspection + moisture mapping", "Fee confirmed when you book", "Typical industry: $150-$300"],
        ["Air sampling (per sample, incl. lab)", "$75 – $150", "Most homes need 2–4 samples, including the outdoor control"],
        ["Surface sampling (swab/tape-lift, incl. lab)", "$75 – $150", "Per suspect area"],
        ["Full inspection + sampling package", "$300 – $800", "Typical total for a standard home"],
        ["Written remediation protocol", "Included", "Delivered with every inspection, yours to keep"],
        ["Thermal imaging scan", "$150 – $300", "Add-on for hunting hidden moisture"],
        ["Post-remediation verification", "$200 – $500", "Clearance testing after remediation is complete"],
      ],
    },
    { type: "h2", text: "How to Read a Remediation Quote" },
    {
      type: "p",
      text: "A real quote is itemized: inspection, containment, removal, treatment, moisture fix, and clearance testing as separate lines, with one fixed total valid for 30 days. Before you approve any quote (ours or anyone else's), check for these:",
    },
    {
      type: "list",
      items: [
        "Containment listed as its own line: a quote with no containment line is a quote that skips containment.",
        "Clearance testing included or offered: independent verification after the job, not the remediator grading their own work.",
        "The moisture fix quoted separately: if the leak, drainage, or ventilation repair isn't in the quote, the mold will return and you'll pay twice.",
        "A fixed total, not an open-ended estimate: partner specialists' quotes are fixed in writing before work starts and valid for 30 days.",
        "No pressure to sign on the spot: a company confident in its quote will let you compare it against two others.",
      ],
    },
    { type: "h2", text: "Try the Cost Estimator" },
    {
      type: "p",
      text: "The cost estimator gives a 30-second ballpark from the same 2026 national ranges on this page: pick the area and the severity and it returns a range. It is an estimate only. A professional inspection by a certified local specialist is a separate, paid service and produces the exact written quote. You will find the estimator in the tools section below.",
    },
    {
      type: "stat",
      text: "Most U.S. homeowners pay $1,500 to $3,500 for a typical mold remediation, the middle of the national range and the most common job size. Small contained jobs start around $500; whole-house contamination after major water damage can reach $10,000 to $30,000.",
    },
    { type: "h2", text: "Mold Removal Cost by Job Size" },
    {
      type: "p",
      text: "If you do not know which room the mold is in yet, size is the next-best way to budget. These are the same published U.S. ranges used across this site, grouped by how much of the home is affected:",
    },
    {
      type: "table",
      caption: "Mold remediation cost by job size (published U.S. ranges)",
      head: ["Job size", "Typical Range", "What it usually means"],
      rows: [
        ["Small (under 10 sq ft)", "$500 – $1,500", "Contained, localized growth; minimal demolition"],
        ["Moderate (10–100 sq ft)", "$1,500 – $3,500", "Most common job size; full containment, multi-day work"],
        ["Large / multi-room", "$3,500 – $8,000+", "Full containment, negative air, extensive material removal"],
        ["Whole house (severe water damage)", "$10,000 – $30,000", "Structural dry-out, rebuild, and verification"],
      ],
    },
    {
      type: "p",
      text: "Size is the single biggest driver of price, ahead of room and severity. Under 10 square feet is a small contained job; over 100 square feet means full containment and multi-day work. But size alone never sets the price: a small patch inside a finished wall costs more than the same patch on bare concrete, because drywall, insulation, and carpet are porous and must be cut out and replaced, while bare concrete and wood are cleaned in place. That is why no honest company quotes an exact price from a phone description. The inspection exists to measure the area, the materials, and the moisture source, and turn them into one fixed written quote.",
    },
    { type: "h2", text: "Costs People Forget to Budget For" },
    {
      type: "p",
      text: "The remediation quote is rarely the whole bill. These are the line items homeowners most often discover after the fact. Every one of them already appears on this site, and every one of them should be in the quote before you sign:",
    },
    {
      type: "list",
      items: [
        "Clearance testing: independent third-party verification after the job, typically $150 to $500. It is the cheapest insurance that the work actually held, and a quote with no clearance line is a quote that skips verification.",
        "The moisture fix: sump pump installation $1,000 to $2,500, interior French drains $3,000 to $7,000, a bath vent reroute $300 to $600 per vent. If the leak, drainage, or ventilation repair is not in the quote, the mold will return and you will pay twice.",
        "Insulation replacement: blown-in insulation adds $1.50 to $3.50 per square foot after remediation, and it is quoted as a separate line item.",
        "Drywall removal and replacement: $1,000 to $2,900 per affected area, plus the rebuild of any finished space that was opened up.",
        "Structural repair: soft joists, rotted subfloor, or sheathing replacement turns a remediation job into a remediation-plus-repair job, and your inspector will say so plainly during the inspection visit.",
        "Lab sampling, when warranted: air or surface samples run $75 to $150 each, and the specialist confirms every sample and its exact cost in writing before collecting anything.",
      ],
    },
    { type: "h2", text: "How to Keep Your Mold Removal Cost Down" },
    {
      type: "list",
      items: [
        "Act within 24 to 48 hours of a water event. That is the window the EPA cites for mold beginning to grow after water exposure. Get standing water extracted, run fans and a dehumidifier immediately, and call for an inspection even if everything looks dry on the surface.",
        "Fix the water source first: a $300 vent reroute or a repaired leak today is a $3,500 remediation you never need.",
        "Get itemized quotes and compare them line by line: containment, removal, treatment, moisture fix, and clearance testing should each appear as its own line, with one fixed total. A low quote that skips containment or clearance testing is not cheaper. It is incomplete.",
        "Do not skip the moisture fix to save money. Remediation without fixing the water source is a temporary cleanup, and the second job costs more than the first.",
        "For a tiny patch on a hard surface (under about 10 square feet on tile, glass, or metal), DIY with an N95 mask and gloves is reasonable, per the EPA's own guidance. Anything bigger, anything inside walls, or any home with asthma sufferers needs professional containment-based remediation.",
        "Use the inspection: a certified local specialist turns published national ranges into one fixed written quote for your home, valid for 30 days. A professional inspection is a separate, paid service, with the fee confirmed before the visit.",
      ],
    },
    {
      type: "cta",
      title: "Get Your Exact Price: inspection.",
      body: "No ballpark, no guessing: a certified inspector maps the mold and the moisture, then hands you one fixed written quote. The quote is valid for 30 days.",
    },
  ],

  faqs: [
    {
      question: "How much does mold removal cost?",
      answer:
        "Most homeowners pay $1,500 to $3,500 for a typical remediation, with small contained jobs starting around $500 and large multi-room projects reaching $3,500 to $8,000 or more. Whole-house contamination after major water damage can run $10,000 to $30,000. Your inspection produces an exact written quote. These ranges reflect what most customers actually pay.",
    },
    {
      question: "How much does crawl space mold removal cost?",
      answer:
        "The 2026 national range for the crawl space area is $500 to $2,000. A full crawl space remediation typically runs $2,000 to $6,000, and full encapsulation (the permanent moisture fix) adds $5,000 to $15,000 depending on size and whether drainage or a sump pump is needed. Your inspection produces an exact written quote for your crawl space.",
    },
    {
      question: "How much does attic mold removal cost?",
      answer:
        "The 2026 national range for the attic area is $1,000 to $4,000. A moderate attic remediation (100–500 sq ft) typically runs $1,500 to $3,500, with small localized jobs from $800 and whole-attic projects reaching $3,500 to $7,000 or more. Insulation replacement adds $1.50 to $3.50 per square foot. Your inspection produces an exact written quote.",
    },
    {
      question: "How much does basement mold removal cost?",
      answer:
        "The 2026 national range for the basement area is $500 to $3,000. A moderate basement remediation (25–100 sq ft) typically runs $1,500 to $3,500, with small unfinished-area jobs from $500 and finished-basement projects reaching $3,000 to $10,000 or more. Sump pump installation adds $1,000 to $2,500 if the moisture source needs fixing. Your inspection produces an exact written quote.",
    },
    {
      question: "How much does mold remediation cost per square foot?",
      answer:
        "Remediation is quoted per job, not per square foot. No published per-square-foot remediation rate exists, and anyone quoting a flat per-square-foot price is oversimplifying. The per-square-foot figures on this site are for adjacent work, not remediation itself: blown-in insulation replacement at $1.50 to $3.50 per square foot, and interior French drains at roughly $50 to $90 per linear foot. Your exact price comes from the inspection, as one fixed written quote.",
    },
    {
      question: "Does homeowners insurance cover mold removal?",
      answer:
        "It depends on the cause, not the room. Insurance typically covers mold that resulted from a sudden covered peril (a burst pipe, storm damage, an appliance hose failure) but excludes mold from long-term moisture, seepage, or maintenance issues. The partner specialist's inspection documents the moisture source in detail, which is exactly the evidence adjusters need to evaluate the claim.",
    },
    {
      question: "Why do quotes for the same job vary so much?",
      answer:
        "Because quotes are not all quoting the same job. A low quote often skips containment, skips clearance testing, or leaves the moisture fix out entirely, and each of those shows up later as a second bill or a returning colony. Compare line by line: containment, removal, treatment, moisture fix, and clearance testing should each appear as its own line, with one fixed total. Partner specialists' quotes are fixed in writing before work starts and valid for 30 days.",
    },
    {
      question: "How much does an inspection cost?",
      answer:
        "Visual inspection and moisture mapping are booked by phone, with the fee confirmed before the visit. If lab testing is warranted, air or surface samples run $75 to $150 each and the specialist confirms every sample and its exact cost in writing before collecting anything. An inspection never turns into a surprise invoice.",
    },
    {
      question: "What does the cost estimator on this site use?",
      answer:
        "The estimator uses published 2026 HomeAdvisor national ranges by area and severity: attic $1,000 to $4,000, basement $500 to $3,000, bathroom $500 to $1,000, crawl space $500 to $2,000, behind drywall $1,000 to $20,000, HVAC $3,000 to $10,000, whole house $10,000 to $30,000. Pick your area and severity and it returns a ballpark range. It is an estimate only. Your inspection gives the exact written quote.",
    },
    {
      question: "Can I get an exact price without an inspection?",
      answer:
        "No, and be wary of anyone who offers one. An exact price requires knowing the area, the extent, the materials involved, and the moisture source, and none of that can be determined from a phone description. The inspection exists precisely for this: a certified inspector maps everything and hands you one fixed written quote. Until then, the ranges on this page are the honest answer.",
    },
    {
      question: "Why is mold removal so expensive?",
      answer:
        "Because a real remediation is six jobs in one: inspection and moisture mapping, containment under negative-air pressure with HEPA filtration, controlled removal of mold-rooted materials in sealed bags, HEPA vacuuming and antimicrobial treatment of every remaining surface, elimination of the moisture source, and clearance verification with a complete photo log and written warranty. Containment equipment, HEPA filtration, protective gear, disposal, and the moisture fix all cost real money, and a quote that skips any of them is not cheaper. It is incomplete. The price also reflects what is being protected: your home's structure and the air your family breathes.",
    },
    {
      question: "What is the cheapest way to remove mold?",
      answer:
        "For a tiny patch on a hard surface (under about 10 square feet on tile, glass, or metal), DIY with an N95 mask, gloves, and eye protection is reasonable, per the EPA's own guidance. For anything bigger, anything inside walls, or any home with asthma sufferers, the cheapest option is a professional job done once: containment-based remediation with the moisture source fixed. The most expensive mold removal is always the second one: the job that follows a cheap cleanup that skipped containment, skipped the moisture fix, or skipped verification, and let the colony come back.",
    },
  ],

  processSteps: [
    {
      name: "Inspection and moisture mapping",
      text: "Certified inspector maps the mold and the moisture with meters and thermal imaging, and delivers a written findings report with photos.",
    },
    {
      name: "Fixed written quote",
      text: "One itemized quote (inspection, containment, removal, treatment, moisture fix, clearance testing), fixed in writing and valid for 30 days.",
    },
    {
      name: "Containment",
      text: "Work zone sealed with polyethylene barriers under negative air pressure so spores cannot enter living spaces.",
    },
    {
      name: "Removal and treatment",
      text: "Contaminated porous materials removed in sealed bags; remaining surfaces HEPA-vacuumed and treated with EPA-registered antimicrobial.",
    },
    {
      name: "Moisture fix",
      text: "The leak, drainage, or ventilation defect is repaired and quoted as its own line item: the step that makes the fix permanent.",
    },
    {
      name: "Verification and documentation",
      text: "Post-remediation verification with optional third-party sampling, complete photo log, and written warranty.",
    },
  ],
};
