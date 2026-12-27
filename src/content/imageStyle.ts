export type ImageStyle = "photos" | "illustrations" | "illustrations-lime" | "rus-cold" | "rus-warm";

/** Welke versie de site standaard toont. "rus-cold" = huisstijl uit het brandbook, "rus-warm" = dezelfde opbouw in de kleuren van Orange. */
export const imageStyle: ImageStyle = "illustrations-lime";

/** Toont bezoekers de knop Photos / Orange / Lime / RUS Cold / RUS Warm. Op false zien ze alleen imageStyle. */
export const showImageSwitch: boolean = true;

/** Sleutel in localStorage waarin de keuze van de bezoeker staat. */
export const imageStyleKey = "image-style";

/** Map met illustraties per versie (gemaakt met scripts/illustrations.mjs). Geen map = de foto. */
const folders: Partial<Record<ImageStyle, string>> = {
  illustrations: "illustrations",
  "illustrations-lime": "illustrations-lime",
  "rus-cold": "illustrations-cold",
  "rus-warm": "illustrations",
};

/** /images/naam.jpg -> /images/illustrations/naam.webp */
export const imageFor = (photo: string, style: ImageStyle) =>
  folders[style] ? photo.replace(/^\/images\/(.+)\.jpg$/, `/images/${folders[style]}/$1.webp`) : photo;

export const imageStyles: { value: ImageStyle; label: string }[] = [
  { value: "photos", label: "Photos" },
  { value: "illustrations", label: "Orange" },
  { value: "illustrations-lime", label: "Lime" },
  { value: "rus-cold", label: "RUS Cold" },
  { value: "rus-warm", label: "RUS Warm" },
];
