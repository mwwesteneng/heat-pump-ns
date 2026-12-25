import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { ImageStyleSwitch } from "@/components/ImageStyleSwitch";
import { SiteFooter } from "@/components/SiteFooter";
import { imageStyle } from "@/content/imageStyle";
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

export const metadata: Metadata = {
  title: "Heat Pump NS | The future is electric",
  description: "Smart heating, powerful cooling and control over your energy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-images={imageStyle} className={`${jakarta.variable} ${cormorant.variable}`}>
      <body>
        {children}
        <SiteFooter />
        {process.env.NODE_ENV !== "production" && <ImageStyleSwitch />}
      </body>
    </html>
  );
}
