export type ImageStyle = "photos" | "illustrations" | "illustrations-lime" | "rus-blue" | "rus-orange";

/** Welke versie de site standaard toont. "rus-blue" = huisstijl uit het brandbook, "rus-orange" = dezelfde opbouw in de kleuren van Orange. */
export const imageStyle: ImageStyle = "illustrations-lime";

/** Toont bezoekers de knop Photos / Orange / Lime / RUS Blue / RUS Orange. Op false zien ze alleen imageStyle. */
export const showImageSwitch: boolean = false;

/** Lime en de RUS-versies tonen het RUS-logo en de naam Heat Pumps RUS; Photos en Orange het NW-woordmerk. */
export const usesRusLogo = (style: ImageStyle) => style === "illustrations-lime" || style.startsWith("rus-");

/** Sleutel in localStorage waarin de keuze van de bezoeker staat. */
export const imageStyleKey = "image-style";

/** Map met illustraties per versie (gemaakt met scripts/illustrations.mjs). Geen map = de foto. */
const folders: Partial<Record<ImageStyle, string>> = {
  illustrations: "illustrations",
  "illustrations-lime": "illustrations-lime",
  "rus-blue": "illustrations-blue",
  "rus-orange": "illustrations",
};

/** /images/naam.jpg -> /images/illustrations/naam.webp */
export const imageFor = (photo: string, style: ImageStyle) =>
  folders[style] ? photo.replace(/^\/images\/(.+)\.jpg$/, `/images/${folders[style]}/$1.webp`) : photo;

export const imageStyles: { value: ImageStyle; label: string }[] = [
  { value: "photos", label: "Photos" },
  { value: "illustrations", label: "Orange" },
  { value: "illustrations-lime", label: "Lime" },
  { value: "rus-blue", label: "RUS Blue" },
  { value: "rus-orange", label: "RUS Orange" },
];
