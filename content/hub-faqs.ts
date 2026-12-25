import { siteConfig } from "@/lib/site-config";
import type { StateData, CityData, TownData } from "@/data/types";

export type HubFaq = { q: string; aHtml: string };

const insp = (label: string) =>
 `<br/><a href="/services/mold-inspection-testing/"><strong>${label} →</strong></a>`;

/** State hub FAQ (6), from the state-hub template. */
export function stateFaqs(state: StateData): HubFaq[] {
 const cities = "Dayton";
 return [
 {
 q: `How much does mold remediation cost in ${state.name}?`,
 aHtml: `Professional remediation nationally averages <strong>$1,223–$3,757</strong>, with most homeowners spending about <strong>$2,368</strong> (HomeAdvisor, 2026).${
 state.costNote ? ` ${state.costNote}` : ""
 } Most jobs run $10–$25 per square foot; inspection costs $303–$1,075 (Angi, 2026). <span class="heo">The price nobody quotes you is the price of waiting.</span>${insp("Get your inspection")}`,
 },
 {
 q: `Does ${state.name} require a license for mold remediation?`,
 aHtml: `${state.moldLawNote ?? ""} Regulations vary widely by state: a few (like Florida, Texas, and New York) have specific mold licensing laws. Certified local mold specialists follow certified containment protocol on every job regardless.<br/><a href="/process/"><strong>The certified process →</strong></a>`,
 },
 {
 q: `Why do so many ${state.name} homes get basement mold?`,
 aHtml: `Basements sit below grade where moisture collects: seepage, condensation, and storm flooding all feed growth. Seasonal freeze-thaw cycles open small foundation cracks that become water entry points each spring. Fixing the water entry is always part of the remediation scope a certified local specialist quotes.<br/><a href="/services/basement-mold-removal/"><strong>Basement mold removal →</strong></a>`,
 },
 {
 q: `Will homeowners insurance cover mold damage in ${state.name}?`,
 aHtml: `Usually <strong>only when the mold results from a covered peril</strong> (a burst pipe, sudden appliance failure), not neglect or long-term leaks. Policies and state rules vary. <span class="heo">Call your insurer BEFORE you book an inspection. The order matters.</span>${insp("Get documented for your claim")}`,
 },
 {
 q: `How fast can mold grow after a winter pipe burst?`,
 aHtml: `Within <strong>24–48 hours</strong> of water exposure (EPA). The clock starts when the water stops, not when you notice the damage, and without the moisture fix, mold comes back.<br/><a href="/process/"><strong>See the 24–48 hour timeline →</strong></a>`,
 },
 {
 q: `Which ${state.name} cities are covered?`,
 aHtml: `Current coverage includes ${cities}. MoldMelt connects homeowners with certified local mold specialists, and every city page carries the same certified process.<br/><a href="/locations/"><strong>All locations →</strong></a>`,
 },
 ];
}

/** City hub FAQ (7), partner voice. Dayton is the only city hub. */
export function cityFaqs(state: StateData, city: CityData): HubFaq[] {
 return [
 {
 q: `How do I know if my ${city.name} home has a mold problem?`,
 aHtml: `Musty odors that survive cleaning, visible spots on ceilings or walls, and allergy symptoms that ease when you leave the house all earn an inspection. Start with the <a href="/checklist/"><strong>Mold Self-Inspection Checklist</strong></a>, then trace the moisture source with the <a href="/tools/moisture-detective/"><strong>Moisture Detective</strong></a> tool.${insp("Get it tested")}`,
 },
 {
 q: `How much does mold remediation cost in ${city.name}?`,
 aHtml: `Nationally, professional remediation averages <strong>$1,223–$3,757</strong> (HomeAdvisor, 2026).${
 city.costNote ? ` ${city.costNote}` : ""
 } Most jobs run $10–$25 per square foot; inspection costs $303–$1,075 (Angi, 2026). Estimate a job with the <a href="/tools/mold-cost-calculator/"><strong>mold cost calculator</strong></a>, then a certified local specialist confirms the exact written quote at inspection.<br/><a href="#city-estimator"><strong>Estimate your job above →</strong></a>`,
 },
 {
 q: `What are the most common mold problems in ${city.name} homes?`,
 aHtml: `${city.moldStory} The pattern seen most often: attic growth from ice dams and poor ventilation, basement mold after spring storms, and bathroom mold from undersized exhaust fans.${insp("Get your home assessed")}`,
 },
 {
 q: `Which ${city.name} neighborhoods and nearby towns are covered?`,
 aHtml: `Coverage spans Downtown Dayton, Dayton Innerwest, and Central Dayton, the 40-plus named neighborhoods listed on this page, from the Oregon District and South Park to Old North Dayton and Belmont, plus the 23 towns around the city, from Kettering and Beavercreek to Springfield and Oakwood. MoldMelt connects homeowners with certified local mold specialists serving the Dayton, Ohio area.<br/><a href="#final-cta"><strong>Book an inspection →</strong></a>`,
 },
 {
 q: `How long does mold remediation take in a ${city.name} home?`,
 aHtml: `Most residential jobs take <strong>1–3 days</strong>; whole-house jobs can take 3–10+ days. The partner specialist gives you a timeline in writing before work starts.<br/><a href="/process/"><strong>The documented 6-step process →</strong></a>`,
 },
 {
 q: `Can mold affect my home sale in ${city.name}?`,
 aHtml: `Yes. Visible mold or a failed inspection can stall or kill a sale. Professional remediation by a certified local specialist, with moisture-fix documentation, protects your price. See the <a href="/guides/selling-home/"><strong>selling a home with mold guide</strong></a>.${insp("Pre-listing inspection")}`,
 },
 {
 q: `How much does an inspection in ${city.name} cost?`,
 aHtml: `Inspection costs run $303–$1,075 nationally (Angi, 2026), confirmed when you book. A certified local specialist finds the mold, scopes the job, and gives you a written quote. A professional inspection is a separate, paid service; the <a href="/checklist/"><strong>Mold Self-Inspection Checklist</strong></a> is the do-it-yourself starting point.<br/><a href="#final-cta"><strong>Book it now →</strong></a>`,
 },
 ];
}

/** Town FAQ (4), from the town template. */
export function townFaqs(
 state: StateData,
 city: CityData,
 town: TownData
): HubFaq[] {
 const base = `/${state.slug}/${city.slug}`;
 return [
 {
 q: `How much does mold removal cost in ${town.name}?`,
 aHtml: `Nationally, professional remediation averages <strong>$1,223–$3,757</strong>, with most homeowners spending about <strong>$2,368</strong> (HomeAdvisor, 2026).${
 town.costNote ? ` ${town.costNote}` : ""
 } Most jobs run $10–$25 per square foot. <span class="heo">The price nobody quotes you is the price of waiting.</span>${insp("Get your inspection")}`,
 },
 {
 q: `What causes mold in ${town.name} homes?`,
 aHtml: `${town.moldNote ?? town.moldStory} The usual suspects everywhere: roof leaks feeding attic growth, basement seepage after storms, bathroom fans venting into attics, and indoor humidity above 60%. Mold can begin growing within 24–48 hours of water exposure (EPA).<br/><a href="${base}/"><strong>How ${city.name} compares →</strong></a>`,
 },
 {
 q: `How do I book a mold inspection in ${town.name}?`,
 aHtml: `Call to book: MoldMelt connects homeowners with certified local mold specialists, and the specialist finds the mold, scopes the job, and gives you a written quote. The Mold Self-Inspection Checklist is the do-it-yourself starting point. A professional inspection is a separate, paid service, with the fee confirmed before the visit. If there is no mold, the specialist tells you that too.<br/><a href="#final-cta"><strong>Book it now →</strong></a>`,
 },
 {
 q: `How quickly can an inspection be scheduled in ${town.name}?`,
 aHtml: `Certified local mold specialists schedule inspections across the Miami Valley. Call <a href="${siteConfig.phoneHref}">${siteConfig.phoneDisplay}</a> to book the next available slot. For active water damage, call immediately: mold starts within 24–48 hours (EPA).<br/><a href="/process/"><strong>What happens on the visit →</strong></a>`,
 },
 ];
}
