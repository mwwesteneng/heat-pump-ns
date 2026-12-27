"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { defaultArea } from "@/content/branches";
import { branchLogos } from "@/content/branchLogos";
import { branchFromPath, saveBranch, useBranch } from "./useBranch";

/** Onthoudt het gekozen gebied; het overzicht /branches zet het logo terug naar North West. */
export function BranchMemory() {
  const pathname = usePathname();
  useEffect(() => {
    const branch = branchFromPath(pathname);
    if (branch !== undefined) saveBranch(branch?.slug ?? null);
    document.documentElement.removeAttribute("data-branch-pending");
  }, [pathname]);
  return null;
}

/** Gebiedsnaam in het RUS-logo: lijn en tekst onder RUS (brandbook p. 10). */
export function LogoArea() {
  const name = useBranch()?.name ?? defaultArea;
  return (
    <>
      <title>{`Heat Pumps RUS ${name}`}</title>
      <g className="logo-area">
        <path fill="var(--logo-accent)" d={branchLogos[name].line} />
        <path fill="var(--logo-main)" d={branchLogos[name].text} />
      </g>
    </>
  );
}

/** Gebiedsnaam achter het woordmerk "Heat Pumps" (Photos en Orange). */
export function WordmarkArea() {
  const branch = useBranch();
  return <span className={branch ? "logo-area stacked" : "logo-area"}>Heat Pumps <em>{branch?.name ?? "NW"}</em></span>;
}
