import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { canSendMail } from "@/content/mail";
import { GrantCheck } from "./GrantCheck";

export const metadata: Metadata = {
  title: "Can I get the grant? | Heat Pumps RUS",
  description: "Check in two minutes if you're likely to qualify for £7,500 off a heat pump in England or Wales.",
};

export default function GrantCheckPage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap page narrow">
        <h1>Can I get the grant?</h1>
        <p className="lead">
          The Boiler Upgrade Scheme takes £7,500 or more off a heat pump. Answer a few questions to see if you&rsquo;re
          likely to qualify. It takes about two minutes.
        </p>
        <GrantCheck canSend={canSendMail()} />
      </main>
    </>
  );
}
