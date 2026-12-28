import type { ReactNode } from "react";
import { shownStyles, usesRusLogo } from "@/content/imageStyle";

// Toont `brand` als de bezoeker "RUS Blue" of "RUS Orange" kiest en anders de gewone inhoud (geregeld in globals.css).
export function Swap({ children, brand }: { children: ReactNode; brand: ReactNode }) {
  // Alleen teksten die een bezoeker te zien kan krijgen staan in de pagina.
  if (shownStyles.every((s) => !s.startsWith("rus-"))) return children;
  if (shownStyles.every((s) => s.startsWith("rus-"))) return brand;
  return (
    <>
      <span className="only-std">{children}</span>
      <span className="only-brand">{brand}</span>
    </>
  );
}

// Tekst waarin de bedrijfsnaam meewisselt met het logo: RUS in Lime, Green en de RUS-versies, NW in Photos en Orange.
export function Branded({ text }: { text: string }) {
  if (!text.includes("Heat Pumps NW")) return text;
  const rus = text.replaceAll("Heat Pumps NW", "Heat Pumps RUS");
  if (shownStyles.every(usesRusLogo)) return rus;
  if (!shownStyles.some(usesRusLogo)) return text;
  return (
    <>
      <span className="name-nw">{text}</span>
      <span className="name-rus">{rus}</span>
    </>
  );
}
