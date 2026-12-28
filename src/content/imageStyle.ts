export type GreenStyle = "illustrations-green" | "illustrations-green-2" | "illustrations-green-3" | "illustrations-green-4" | "illustrations-green-5" | "illustrations-green-6" | "illustrations-green-motion";
export type ImageStyle = "photos" | "illustrations" | "illustrations-lime" | GreenStyle | "rus-blue" | "rus-orange";

/** Welke versie de site standaard toont. "rus-blue" = huisstijl uit het brandbook, "rus-orange" = dezelfde opbouw in de kleuren van Orange. */
export const imageStyle: ImageStyle = "illustrations-lime";

/** Toont bezoekers de knop met de versies uit imageStyles. Op false zien ze alleen imageStyle. */
export const showImageSwitch: boolean = true;

/** Lime, Green en de RUS-versies tonen het RUS-logo en de naam Heat Pumps RUS; Photos en Orange het NW-woordmerk. */
export const usesRusLogo = (style: ImageStyle) => style === "illustrations-lime" || style.startsWith("illustrations-green") || style.startsWith("rus-");

/** Sleutel in localStorage waarin de keuze van de bezoeker staat. */
export const imageStyleKey = "image-style";

/** Map met illustraties per versie (gemaakt met scripts/illustrations.mjs). Geen map = de foto. */
const folders: Partial<Record<ImageStyle, string>> = {
  illustrations: "illustrations",
  "illustrations-lime": "illustrations-lime",
  "illustrations-green": "illustrations-green",
  "illustrations-green-2": "illustrations-green-2",
  "illustrations-green-3": "illustrations-green-3",
  "illustrations-green-4": "illustrations-green-4",
  "illustrations-green-5": "illustrations-green-5",
  "illustrations-green-6": "illustrations-green-6",
  "illustrations-green-motion": "illustrations-green-6",
  "rus-blue": "illustrations-blue",
  "rus-orange": "illustrations",
};

/** /images/naam.jpg -> /images/illustrations/naam.webp */
export const imageFor = (photo: string, style: ImageStyle) =>
  folders[style] ? photo.replace(/^\/images\/(.+)\.jpg$/, `/images/${folders[style]}/$1.webp`) : photo;

/** Versies in de keuzeknop. Uitgezet, maar nog te gebruiken: photos (Photos), illustrations (Orange), rus-blue (RUS Blue) en rus-orange (RUS Orange). */
export const imageStyles: { value: ImageStyle; label: string }[] = [
  { value: "illustrations-lime", label: "Lime" },
  { value: "illustrations-green-motion", label: "Motion" },
  { value: "illustrations-green", label: "Green 1" },
  { value: "illustrations-green-2", label: "Green 2" },
  { value: "illustrations-green-3", label: "Green 3" },
  { value: "illustrations-green-4", label: "Green 4" },
  { value: "illustrations-green-5", label: "Green 5" },
  { value: "illustrations-green-6", label: "Green 6" },
];

/** Versies die een bezoeker te zien kan krijgen. */
export const shownStyles: ImageStyle[] = showImageSwitch ? imageStyles.map((s) => s.value) : [imageStyle];
