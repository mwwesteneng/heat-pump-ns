import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { productPages } from "@/content/navigation";
import { SiteImage } from "@/components/SiteImage";

export const metadata: Metadata = {
  title: "Products | Heat Pumps RUS",
  description: "Heat pumps, solar and battery storage for your home.",
};

export default function ProductsPage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap page">
        <h1>Products</h1>
        <p className="lead">Everything you need to heat and power your home.</p>
        <div className="sol">
          {productPages.map((p) => (
            <Link key={p.href} href={p.href}>
              <SiteImage src={p.img} alt="" />
              {p.soon && <span className="soon">Coming soon</span>}
              <h2>{p.title}</h2>
              <p>{p.text}</p>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
