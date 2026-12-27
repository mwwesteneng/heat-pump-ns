import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Solar | Heat Pumps NW", description: "Solar from Heat Pumps NW is coming soon." };

export default function SolarPage() {
  return <ComingSoon title="Solar" text="We are working on our solar range. Want to know more in the meantime? Get in touch." img="/images/daken-zonnepanelen.jpg" />;
}
