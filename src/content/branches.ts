// Gebieden in het menu "Branches". Elk gebied heeft een eigen pagina en een eigen regel in het logo.
// Nieuw gebied: voeg het hier toe en draai daarna scripts/branch-logos.py.
export const branches = [
  { slug: "cumbria", name: "Cumbria" },
  { slug: "greater-manchester", name: "Greater Manchester" },
  { slug: "lancashire", name: "Lancashire" },
  { slug: "merseyside", name: "Merseyside" },
  { slug: "cheshire", name: "Cheshire" },
  { slug: "west-yorkshire", name: "West Yorkshire" },
  { slug: "south-yorkshire", name: "South Yorkshire" },
  { slug: "tyne-and-wear", name: "Tyne and Wear" },
  { slug: "west-midlands", name: "West Midlands" },
  { slug: "greater-london", name: "Greater London" },
  { slug: "bristol", name: "Bristol" },
  { slug: "kent", name: "Kent" },
] as const;

export type Branch = (typeof branches)[number];

/** Naam in het logo zolang er geen gebied is gekozen. */
export const defaultArea = "North West";
