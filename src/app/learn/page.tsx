import type { Metadata } from "next";
import Link from "next/link";
import { Chevron } from "@/components/Icons";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteImage } from "@/components/SiteImage";

export const metadata: Metadata = {
  title: "Learn about heat pumps | Heat Pumps RUS",
  description: "How a heat pump works, which types there are and what to check in your home.",
};

const steps = [
  { title: "Collect", text: "A fan draws outside air over a cold refrigerant. Even on a winter day, that air contains usable heat." },
  { title: "Compress", text: "An electric compressor raises the temperature of the refrigerant until it is warm enough for your home." },
  { title: "Deliver", text: "The heat passes into the water in your radiators, underfloor heating or hot water cylinder." },
];

const types = [
  { title: "Air-to-water", text: "Takes heat from the outside air and feeds your radiators or underfloor heating. It can also heat your hot water." },
  { title: "Hybrid", text: "A heat pump that works alongside a boiler. The boiler helps out when demand is high, so you still use some gas." },
  { title: "Ground source", text: "Takes heat from pipes buried in the ground. Efficient all year round, but it needs space or a borehole." },
  { title: "Air-to-air", text: "Blows warm air straight into a room and can cool in summer. It does not provide hot water." },
];

const questions = [
  { q: "Will a heat pump work in cold weather?", a: "Yes. It becomes less efficient as the temperature drops, so the system has to be sized for the coldest days in your area. That is why a proper heat loss calculation matters." },
  { q: "Do I need new radiators?", a: "Sometimes. Heat pumps are most efficient with cooler water than a boiler usually supplies, so some rooms may need larger radiators. An installer checks this room by room." },
  { q: "Does my home need to be well insulated?", a: "Good insulation lowers your heat demand and your running costs. It is worth looking at simple measures such as loft insulation and draught-proofing first." },
  { q: "How much space do I need?", a: "You need room outside for the unit, with free airflow around it. A fully electric system usually also needs space indoors for a hot water cylinder." },
  { q: "Will it lower my bills?", a: "That depends on your current fuel, your tariff, your home and how well the system is designed. Ask for an estimate based on your own energy use." },
];

export default function LearnPage() {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap page">
        <h1>Learn about heat pumps</h1>
        <p className="lead">How they work, which types there are and what to check before you choose one.</p>

        <section className="learn-how">
          <SiteImage src="/images/warmtepomp-muur.jpg" alt="Outdoor unit of a heat pump against a wall" />
          <div>
            <h2>How a heat pump works</h2>
            <p>A heat pump moves heat instead of burning fuel. That is how it can deliver more heat than the electricity it uses.</p>
            <ol>
              {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
            </ol>
          </div>
        </section>

        <section>
          <h2>Types of heat pump</h2>
          <div className="learn-types">
            {types.map((t) => <div key={t.title}><h3>{t.title}</h3><p>{t.text}</p></div>)}
          </div>
        </section>

        <section className="learn-faq">
          <h2>Common questions</h2>
          {questions.map((x) => (
            <details key={x.q} className="acc"><summary>{x.q}<Chevron className="chev" /></summary><p>{x.a}</p></details>
          ))}
        </section>

        <section className="learn-cta">
          <h2>Wondering what suits your home?</h2>
          <div className="btns">
            <Link className="btn btn-cta" href="/contact">Book a consultation</Link>
            <Link className="btn btn-ghost" href="/products/heatpumps">View heat pumps</Link>
          </div>
        </section>
      </main>
    </>
  );
}
