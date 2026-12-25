export type ImageStyle = "photos" | "illustrations" | "illustrations-lime";

/** Welke beelden de site standaard toont. */
export const imageStyle: ImageStyle = "illustrations-lime";

/** Toont bezoekers de knop Photos / Orange / Lime. Op false zien ze alleen imageStyle. */
export const showImageSwitch: boolean = true;

/** /images/naam.jpg -> /images/illustrations/naam.webp (gemaakt met scripts/illustrations.mjs) */
export const imageFor = (photo: string, style: ImageStyle) =>
  style === "photos" ? photo : photo.replace(/^\/images\/(.+)\.jpg$/, `/images/${style}/$1.webp`);

export const imageStyles: { value: ImageStyle; label: string }[] = [
  { value: "photos", label: "Photos" },
  { value: "illustrations", label: "Orange" },
  { value: "illustrations-lime", label: "Lime" },
];
