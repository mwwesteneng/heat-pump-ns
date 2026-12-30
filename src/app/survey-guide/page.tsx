import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SurveyList } from "./SurveyList";

export const metadata: Metadata = {
  title: "Get ready for your survey | Heat Pumps RUS",
  description: "Five sets of photos and two papers that help us prepare your heat pump survey.",
};

export default function SurveyGuidePage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap page survey">
        <h1>Get ready for your survey</h1>
        <p className="lead">
          A few photos and papers help us prepare, so we don&rsquo;t need to visit twice. Your phone is all you need. Tick
          things off as you go.
        </p>
        <SurveyList />

        <section className="survey-notes">
          <div>
            <h2>What happens next</h2>
            <p>Keep everything together on your phone. When we plan your survey, we&rsquo;ll tell you where to send it. Missing something? Don&rsquo;t worry, we&rsquo;ll look at it when we visit.</p>
          </div>
          <div>
            <h2>No need to work out your heat loss</h2>
            <p>Heat loss decides the size of your heat pump, so we work it out properly, room by room, during the survey.</p>
          </div>
        </section>

        <section className="learn-cta">
          <h2>Not sure about the grant yet?</h2>
          <div className="btns">
            <Link className="btn btn-cta" href="/grant-check">Check your grant options</Link>
            <Link className="btn btn-ghost" href="/quote">Get a quick estimate</Link>
          </div>
        </section>
      </main>
    </>
  );
}
