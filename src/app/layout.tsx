import type { Metadata } from "next";
import { Archivo, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ImageStyleSwitch } from "@/components/ImageStyleSwitch";
import { InlineScript } from "@/components/InlineScript";
import { SiteFooter } from "@/components/SiteFooter";
import { imageStyle, imageStyleKey, imageStyles, showImageSwitch } from "@/content/imageStyle";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Lettertype van de logo's van UK Property Partners en SpencerReid (footer).
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500"],
});

// Lettertype uit het brandbook van Heat Pumps RUS. Wordt pas geladen als die versie zichtbaar is.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  preload: false,
  fallback: ["Arial", "sans-serif"],
});

// Zet de bewaarde keuze klaar vóór het eerste beeld, zodat de pagina niet verspringt.
const restoreStyle = `try{var s=localStorage.getItem("${imageStyleKey}");if(${JSON.stringify(imageStyles.map((s) => s.value))}.includes(s))document.documentElement.dataset.images=s}catch{}`;

export const metadata: Metadata = {
  title: "Heat Pumps RUS | The future is renewables",
  description: "Smart heating, powerful cooling and control over your energy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-images={imageStyle} className={`${jakarta.variable} ${cormorant.variable} ${archivo.variable}`} suppressHydrationWarning>
      <body>
        {showImageSwitch && <InlineScript html={restoreStyle} />}
        {children}
        <SiteFooter />
        {showImageSwitch && <ImageStyleSwitch />}
      </body>
    </html>
  );
}
