/* eslint-disable @next/next/no-img-element */
import { imageFor, imageStyle, imageStyles, showImageSwitch } from "@/content/imageStyle";

// Toont de foto of de illustratie, afhankelijk van imageStyle.
// Met de keuzeknop staan alle versies in de pagina; verborgen versies laden pas als ze gekozen worden.
export function SiteImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  if (!showImageSwitch) {
    return <img className={className || undefined} src={imageFor(src, imageStyle)} alt={alt} />;
  }
  return (
    <>
      {imageStyles.map(({ value }) => (
        <img key={value} className={`${className} img-style img-${value}`.trim()} src={imageFor(src, value)} alt={alt} loading={value === imageStyle ? undefined : "lazy"} />
      ))}
    </>
  );
}
