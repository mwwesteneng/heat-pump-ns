/* eslint-disable @next/next/no-img-element */
import { imageFor, imageStyle, imageStyles } from "@/content/imageStyle";

// Toont de foto of de illustratie, afhankelijk van imageStyle.
// Lokaal staan alle versies in de pagina, zodat ImageStyleSwitch direct kan wisselen.
export function SiteImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  if (process.env.NODE_ENV === "production") {
    return <img className={className || undefined} src={imageFor(src, imageStyle)} alt={alt} />;
  }
  return (
    <>
      {imageStyles.map(({ value }) => (
        <img key={value} className={`${className} img-style img-${value}`.trim()} src={imageFor(src, value)} alt={alt} loading="lazy" />
      ))}
    </>
  );
}
