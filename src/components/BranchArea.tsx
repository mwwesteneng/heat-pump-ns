"use client";

import { usePathname } from "next/navigation";
import { branches } from "@/content/branches";
import { branchLogos } from "@/content/branchLogos";

/** Het gebied van de huidige branchpagina; op alle andere pagina's null. */
function useBranch() {
  const [, section, slug] = usePathname().split("/");
  return section === "branches" ? (branches.find((b) => b.slug === slug) ?? null) : null;
}

/** Omlijsting van het RUS-logo. Alleen op een branchpagina staat het gebied eronder (brandbook p. 10). */
export function LogoFrame({ children }: { children: React.ReactNode }) {
  const name = useBranch()?.name;
  return (
    <svg className="brand-logo" viewBox={`0 0 831.5 ${name ? 256.5 : 216.8}`} role="img" aria-label={name ? `Heat Pumps RUS ${name}` : "Heat Pumps RUS"}>
      {children}
      {name && <path fill="var(--logo-accent)" d={branchLogos[name].line} />}
      {name && <path fill="var(--logo-main)" d={branchLogos[name].text} />}
    </svg>
  );
}

/** Gebiedsnaam achter het woordmerk "Heat Pumps" (Photos en Orange). */
export function WordmarkArea() {
  const branch = useBranch();
  return <span className={branch ? "stacked" : undefined}>Heat Pumps <em>{branch?.name ?? "NW"}</em></span>;
}
