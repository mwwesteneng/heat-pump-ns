/* eslint-disable @next/next/no-img-element */
import { imageFor, imageStyle, imageStyles, showImageSwitch, type ImageStyle } from "@/content/imageStyle";

type Props = { src: string; alt: string; className?: string; /** ander beeld in de RUS-versies */ brandSrc?: string };

// Toont de foto of de illustratie, afhankelijk van imageStyle.
// Met de keuzeknop staan alle versies in de pagina; verborgen versies laden pas als ze gekozen worden.
export function SiteImage({ src, alt, className = "", brandSrc = src }: Props) {
  const urlFor = (style: ImageStyle) => imageFor(style.startsWith("rus-") ? brandSrc : src, style);
  if (!showImageSwitch) {
    return <img className={className || undefined} src={urlFor(imageStyle)} alt={alt} />;
  }
  // Versies met hetzelfde beeld delen één img.
  const stylesByUrl = Map.groupBy(imageStyles.map((s) => s.value), urlFor);
  return (
    <>
      {[...stylesByUrl].map(([url, styles]) => (
        <img
          key={url} className={`${className} img-style ${styles.map((s) => `img-${s}`).join(" ")}`.trim()}
          src={url} alt={alt} loading={styles.includes(imageStyle) ? undefined : "lazy"}
        />
      ))}
    </>
  );
}
