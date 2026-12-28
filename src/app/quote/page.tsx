import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { EstimateFrame } from "./EstimateFrame";

export const metadata: Metadata = {
  title: "Get a quick estimate | Heat Pumps RUS",
  description: "Find out what a heat pump could cost for your home in under 2 minutes.",
};

export default function QuotePage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap page quote">
        <h1>What could a heat pump cost you?</h1>
        <p className="lead">
          Answer a few questions about your home to find out. It is an estimate, not a final
          quote.
        </p>
        <EstimateFrame />
        <p className="quote-note">
          This tool is provided by Ample. Ample&rsquo;s privacy policy, linked in the tool, explains how your details are
          used. Tool not working, or rather talk to us? <Link href="/contact">Contact us</Link>.
        </p>
      </main>
    </>
  );
}
