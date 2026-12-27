import { WordmarkArea } from "./BranchArea";
import { BrandLogo } from "./BrandLogo";
import { imageStyle, showImageSwitch, usesRusLogo } from "@/content/imageStyle";

// Woordmerk van Heat Pumps NW (Photos en Orange); Lime en de RUS-versies tonen BrandLogo. Neemt de tekstkleur van de omgeving over (currentColor),
// zodat hetzelfde logo werkt op de donkere hero, de witte balk en in de footer.
export function Logo() {
  if (!showImageSwitch && usesRusLogo(imageStyle)) return <BrandLogo />;
  return (
    <>
      <span className="logo-mark">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="16" fill="#ccf822" />
          <path d="M8 13.5c2.7-3 5.3-3 8 0s5.3 3 8 0M8 19.5c2.7-3 5.3-3 8 0s5.3 3 8 0" fill="none" stroke="#081412" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <WordmarkArea />
      </span>
      <BrandLogo />
    </>
  );
}
