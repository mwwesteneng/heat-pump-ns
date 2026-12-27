import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Battery | Heat Pumps NW", description: "Home batteries from Heat Pumps NW are coming soon." };

export default function BatteryPage() {
  return <ComingSoon title="Battery" text="We are working on our home battery page. Want to know more in the meantime? Get in touch." img="/images/thuisbatterij-omvormer.jpg" />;
}
