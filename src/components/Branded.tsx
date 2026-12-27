import type { ReactNode } from "react";
import { imageStyle, showImageSwitch, usesRusLogo } from "@/content/imageStyle";

// Toont `brand` als de bezoeker "RUS Blue" of "RUS Orange" kiest en anders de gewone inhoud (geregeld in globals.css).
export function Swap({ children, brand }: { children: ReactNode; brand: ReactNode }) {
  // Zonder keuzeknop staat alleen de zichtbare tekst in de pagina.
  if (!showImageSwitch) return imageStyle.startsWith("rus-") ? brand : children;
  return (
    <>
      <span className="only-std">{children}</span>
      <span className="only-brand">{brand}</span>
    </>
  );
}

// Tekst waarin de bedrijfsnaam meewisselt met het logo: RUS in Lime en de RUS-versies, NW in Photos en Orange.
export function Branded({ text }: { text: string }) {
  if (!text.includes("Heat Pumps NW")) return text;
  const rus = text.replaceAll("Heat Pumps NW", "Heat Pumps RUS");
  if (!showImageSwitch) return usesRusLogo(imageStyle) ? rus : text;
  return (
    <>
      <span className="name-nw">{text}</span>
      <span className="name-rus">{rus}</span>
    </>
  );
}
