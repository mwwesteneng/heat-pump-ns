import type { Metadata } from "next";
import { Footnotes } from "@/components/Footnotes";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import { products } from "@/content/home";

export const metadata: Metadata = {
  title: "Heat pumps | Heat Pumps RUS",
  description: "Compare our hybrid and fully electric heat pumps, and cooling for your home.",
};

export default function HeatPumpsPage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap page">
        <h1>Heat pumps</h1>
        <p className="lead">
          Keep your boiler and add a heat pump, or switch to fully electric heating. Not sure which one suits your
          home? We are happy to help you choose.
        </p>
        {products.filter((p) => p.key !== "battery").map((p) => (
          <ProductCard key={p.key} product={p} detail />
        ))}
      </main>
      <Footnotes />
    </>
  );
}
