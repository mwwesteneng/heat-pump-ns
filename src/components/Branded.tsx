import type { ReactNode } from "react";

// Toont `brand` als de bezoeker "RUS Blue" of "RUS Orange" kiest en anders de gewone inhoud (geregeld in globals.css).
export function Swap({ children, brand }: { children: ReactNode; brand: ReactNode }) {
  return (
    <>
      <span className="only-std">{children}</span>
      <span className="only-brand">{brand}</span>
    </>
  );
}

// Tekst waarin de bedrijfsnaam meewisselt.
export function Branded({ text }: { text: string }) {
  if (!text.includes("Heat Pumps NW")) return text;
  return <Swap brand={text.replaceAll("Heat Pumps NW", "Heat Pumps RUS")}>{text}</Swap>;
}
