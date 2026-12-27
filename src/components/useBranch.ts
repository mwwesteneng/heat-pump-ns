"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { branches, type Branch } from "@/content/branches";

export const branchKey = "branch";
const changed = "branch-change";

const find = (slug: string | null | undefined): Branch | null => branches.find((b) => b.slug === slug) ?? null;

export function saveBranch(slug: string | null) {
  if (slug) localStorage.setItem(branchKey, slug);
  else localStorage.removeItem(branchKey);
  window.dispatchEvent(new Event(changed));
}

function subscribe(listener: () => void) {
  window.addEventListener(changed, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changed, listener);
    window.removeEventListener("storage", listener);
  };
}

/** undefined = geen branchpagina, null = het overzicht (alle gebieden). */
export function branchFromPath(pathname: string): Branch | null | undefined {
  const [, section, slug] = pathname.split("/");
  return section === "branches" ? find(slug) : undefined;
}

/** Het gekozen gebied: op een branchpagina volgens het adres, elders de laatst gekozen branch. */
export function useBranch(): Branch | null {
  const fromPath = branchFromPath(usePathname());
  const saved = useSyncExternalStore(subscribe, () => localStorage.getItem(branchKey), () => null);
  return fromPath === undefined ? find(saved) : fromPath;
}
