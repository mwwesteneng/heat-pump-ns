export type ImageStyle = "photos" | "illustrations" | "illustrations-lime";

/**
 * Welke beelden de site toont. Met "illustrations" of "illustrations-lime" worden alle foto's vervangen.
 * Lokaal (npm run dev) staat rechtsonder een schakelaar om beide te vergelijken.
 */
export const imageStyle: ImageStyle = "illustrations-lime";

/** /images/naam.jpg -> /images/illustrations/naam.webp (gemaakt met scripts/illustrations.mjs) */
export const imageFor = (photo: string, style: ImageStyle) =>
  style === "photos" ? photo : photo.replace(/^\/images\/(.+)\.jpg$/, `/images/${style}/$1.webp`);

export const imageStyles: { value: ImageStyle; label: string }[] = [
  { value: "photos", label: "Photos" },
  { value: "illustrations", label: "Orange" },
  { value: "illustrations-lime", label: "Lime" },
];
