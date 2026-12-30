// Vragen en regels van de subsidiecheck (/grant-check) voor de Boiler Upgrade Scheme.
// Nagekeken op 30 december 2026 bij gov.uk/apply-boiler-upgrade-scheme en de Ofgem-pagina voor eigenaren.
// De uitslag is nooit een toezegging: de installateur vraagt aan en Ofgem beslist.

export type Answers = Partial<Record<QuestionId, string>>;
export type QuestionId = "country" | "owner" | "home" | "heating" | "gas" | "funding" | "boiler";
type Option = {
  value: string;
  label: string;
  /** "no" = subsidie waarschijnlijk niet mogelijk, "check" = eerst samen bekijken. Leeg = geen bezwaar. */
  outcome?: "no" | "check";
  /** Uitleg in de uitslag bij "no" of "check". */
  why?: string;
};
export type Question = { id: QuestionId; title: string; help?: string; options: Option[]; when?: (a: Answers, today: Date) => boolean };

/** Laatste dag van het hogere bedrag voor olie en LPG. */
const UPLIFT_ENDS = new Date("2027-03-31T23:59:59+01:00");
const offGasFuel = (a: Answers) => a.heating === "oil" || a.heating === "lpg";

export const questions: Question[] = [
  {
    id: "country", title: "Where is the property?",
    options: [
      { value: "england-wales", label: "England or Wales" },
      { value: "scotland", label: "Scotland", outcome: "no", why: "This grant only covers England and Wales. Scotland has its own support, through Home Energy Scotland." },
      { value: "ni", label: "Northern Ireland", outcome: "no", why: "This grant only covers England and Wales." },
    ],
  },
  {
    id: "owner", title: "Do you own the property?", help: "Second homes, rentals and business premises count too.",
    options: [
      { value: "home", label: "Yes, I live there" },
      { value: "other", label: "Yes, I rent it out or use it for something else" },
      { value: "buying", label: "Not yet, I'm buying it", outcome: "check", why: "You need to own the property to get the grant, so timing matters. We can plan ahead with you." },
      { value: "tenant", label: "No, I rent it", outcome: "no", why: "Only the owner can get this grant. If you rent, your landlord could apply for the property." },
    ],
  },
  {
    id: "home", title: "Is it one of these?",
    options: [
      { value: "none", label: "No, none of these" },
      { value: "building", label: "A new build that isn't finished yet", outcome: "no", why: "A new build that the developer is still building isn't covered." },
      { value: "new", label: "A finished new build", outcome: "check", why: "Most new builds aren't covered, but there are exceptions. We need to look at yours." },
      { value: "self-build", label: "A self-build", outcome: "check", why: "Self-builds can qualify if a business has never owned the property. You may need to show proof, such as title deeds." },
      { value: "social", label: "Social housing or shared ownership", outcome: "no", why: "Social housing isn't covered, and that includes shared ownership." },
    ],
  },
  {
    id: "heating", title: "What heats it now?",
    options: [
      { value: "gas", label: "Gas boiler" },
      { value: "oil", label: "Oil boiler" },
      { value: "lpg", label: "LPG boiler" },
      { value: "electric", label: "Electric heating" },
      { value: "low-carbon", label: "Heat pump or biomass boiler", outcome: "no", why: "The grant doesn't cover replacing a heating system that is already low carbon." },
      { value: "other", label: "Something else, or no heating", outcome: "check", why: "The grant is for replacing fossil fuel or electric heating. We need to know more about what you have." },
    ],
  },
  {
    id: "gas", title: "Does the property have a mains gas connection?", help: "Homes on oil or LPG without mains gas can get a higher grant until 31 March 2027.",
    when: (a, today) => offGasFuel(a) && today <= UPLIFT_ENDS,
    options: [{ value: "no", label: "No" }, { value: "yes", label: "Yes" }, { value: "unsure", label: "I'm not sure" }],
  },
  {
    id: "funding", title: "Has it had public funding for a heat pump or biomass boiler before?", help: "Funding for insulation is fine and doesn't count here.",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes", outcome: "no", why: "A property can't get this grant if it already had public funding for a heat pump or biomass boiler." },
      { value: "unsure", label: "I'm not sure", outcome: "check", why: "We need to find out whether the property had funding for a heat pump or biomass boiler before." },
    ],
  },
  {
    id: "boiler", title: "Are you happy for the old boiler to come out completely?", help: "The heat pump then does all your heating and hot water.",
    when: (a) => a.heating === "gas" || offGasFuel(a),
    options: [
      { value: "yes", label: "Yes" },
      { value: "unsure", label: "I'd like to talk about it first", outcome: "check", why: "The grant doesn't cover a heat pump that shares the work with a boiler. We can explain what a full switch means for your home." },
      { value: "no", label: "No, I want to keep it", outcome: "no", why: "The grant doesn't cover hybrid systems, where a heat pump shares the work with a boiler." },
    ],
  },
];

/** De vragen die bij deze antwoorden horen. */
export const questionsFor = (a: Answers, today: Date) => questions.filter((q) => !q.when || q.when(a, today));
const chosen = (q: Question, a: Answers) => q.options.find((o) => o.value === a[q.id]);

export type Result = { outcome: "likely" | "check" | "unlikely"; amount: string; reasons: string[]; summary: { question: string; answer: string }[] };

/** Uitslag, of null zolang er nog een vraag open staat. Een "no" geeft meteen de uitslag. */
export function resultFor(a: Answers, today: Date): Result | null {
  const list = questionsFor(a, today);
  const picked = list.flatMap((q) => chosen(q, a) ?? []);
  const no = picked.filter((o) => o.outcome === "no");
  if (!no.length && picked.length < list.length) return null;
  const check = picked.filter((o) => o.outcome === "check");
  const uplift = offGasFuel(a) && today <= UPLIFT_ENDS;
  return {
    outcome: no.length ? "unlikely" : check.length ? "check" : "likely",
    amount: uplift && a.gas === "no" ? "£9,000" : uplift && a.gas === "unsure" ? "£7,500 or £9,000" : "£7,500",
    reasons: (no.length ? no : check).flatMap((o) => o.why ?? []),
    summary: list.flatMap((q) => { const o = chosen(q, a); return o ? [{ question: q.title, answer: o.label }] : []; }),
  };
}
