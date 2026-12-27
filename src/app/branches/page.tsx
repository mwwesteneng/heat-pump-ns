import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import { SiteHeader } from "@/components/SiteHeader";
import { branches } from "@/content/branches";

export const metadata: Metadata = {
  title: "Branches | Heat Pumps RUS",
  description: "Choose your area in England.",
};

export default function BranchesPage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap page">
        <h1>Branches</h1>
        <p className="lead">Choose your area in England.</p>
        <ul className="branch-list">
          {branches.map((b) => (
            <li key={b.slug}><Link href={`/branches/${b.slug}`}>{b.name}<Arrow /></Link></li>
          ))}
        </ul>
      </main>
    </>
  );
}
