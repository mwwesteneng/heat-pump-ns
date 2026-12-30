import Link from "next/link";
import { Branded, Swap } from "@/components/Branded";
import { FlyerCard } from "@/components/FlyerCard";
import { Footnotes } from "@/components/Footnotes";
import { shownStyles } from "@/content/imageStyle";
import { HeroMotion } from "@/components/HeroMotion";
import { HeroVideo } from "@/components/HeroVideo";
import { Arrow, Chevron } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import {
  ecoImage, ecosystem, grantImage, hero, news, products, promoImage,
  services, solutions,
} from "@/content/home";
import { SiteImage } from "@/components/SiteImage";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <header className="hero">
        {shownStyles.some((s) => !s.startsWith("illustrations-green-motion")) && <SiteImage className="poster" src={hero.poster} brandSrc={hero.brandPoster} alt="" />}
        {hero.video && <HeroVideo />}
        {shownStyles.some((s) => s.startsWith("illustrations-green-motion")) && <HeroMotion />}
        <div className="hero-inner wrap">
          <h1><Swap brand="Heat pumps, done properly.">The future<br /> is <span className="hl">renewables</span></Swap></h1>
          <p>
            <Swap brand="A warm home, planned and fitted with care. Eligible homes in England and Wales get £7,500 off through the Boiler Upgrade Scheme.">
              Smart heating, powerful cooling and control over your energy
            </Swap>
          </p>
          <div className="btns">
            <Link className="btn btn-cta btn-start" href="/grant-check"><span>Can I get the grant?<small>Takes about two minutes</small></span><Arrow /></Link>
            <a className="btn btn-ghost-light" href="#oplossingen">Explore our solutions</a>
          </div>
        </div>
      </header>

      <section className="subsidy wrap">
        <div className="card">
          <div className="txt">
            <div className="kicker">For homes in England and Wales</div>
            <h2>£7,500 towards your new heat pump</h2>
            <p>
              The government&rsquo;s Boiler Upgrade Scheme takes £7,500 off the cost of an eligible air-to-water or ground
              source heat pump. Heating with oil or LPG and no mains gas connection? You could get £9,000 until 31 March
              2027. Your MCS certified installer applies for you and takes the grant off your quote. Eligibility criteria
              apply. Hybrid systems are not eligible.
            </p>
            <Link className="btn btn-cta btn-start" href="/grant-check"><span>Can I get the grant?<small>Takes about two minutes</small></span><Arrow /></Link>
          </div>
          <div className="img"><SiteImage src={grantImage} alt="Row of terraced houses" /></div>
        </div>
      </section>

      <div className="wrap usps" id="why">
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 21V4m0 0h11l-2 4 2 4H5" /></svg>
          Designed with care
        </div>
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>
          Everything arranged, from advice to installation
        </div>
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3l8 3v6c0 4.5-3.3 7.8-8 9-4.700-1.200-8-4.500-8-9V6l8-3zM8.500 12l2.500 2.500 4.500-5" /></svg>
          MCS certified
        </div>
      </div>

      <section className="promo wrap">
        <div className="card">
          <SiteImage src={promoImage} alt="Home battery with inverter" />
          <div className="txt">
            <h2>Home batteries are on the way.</h2>
            <p>
              Store electricity and use it when you need it. Our home battery range is coming soon.
            </p>
            <Link className="btn btn-ghost" href="/products/battery">Discover HomeBattery <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="section wrap" id="oplossingen">
        <h2 className="center">Solutions for your home</h2>
        <div className="sol">
          {solutions.map((s) => (
            <a key={s.title} href="#">
              <SiteImage src={s.img} alt="" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <h2 className="center">Our products</h2>
        {products.map((p) => <ProductCard key={p.key} product={p} />)}
      </section>

      <section className="section wrap estimate-cta">
        <div className="learn-cta">
          <div>
            <h2>What could a heat pump cost you?</h2>
            <p>Answer a few questions about your home and get an estimate in under 2 minutes.</p>
          </div>
          <Link className="btn btn-cta" href="/quote">Get a quick estimate</Link>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: "4rem" }}>
        <h2 className="center">Our services</h2>
        <div className="serv">
          {services.map((s) => (
            <a key={s.name} href="#">
              <h3><Branded text={s.title} /></h3>
              <p><Branded text={s.name} /></p>
              <span className="btn btn-ghost btn-sm">{s.cta}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="eco">
        <div className="wrap">
          <div>
            <h2>Everything connected</h2>
            <p className="intro">
              The <Branded text="Heat Pumps NW" /> ecosystem is the complete solution for home energy. Make your home more sustainable step
              by step, with every product making your system even better.
            </p>
            {ecosystem.map((e, i) => (
              <details key={e.title} className="acc" name="eco" open={i === 0}>
                <summary><span className="num">{i + 1}</span>{e.title}<Chevron className="chev" /></summary>
                <p>{e.brandText ? <Swap brand={e.brandText}>{e.text}</Swap> : e.text}</p>
              </details>
            ))}
          </div>
          <SiteImage src={ecoImage} alt="Aerial view of a residential neighbourhood" />
        </div>
      </section>

      <FlyerCard />

      <section className="section wrap">
        <div className="news-head">
          <h2>Latest news</h2>
          <a className="btn btn-ghost btn-sm" href="#">More news <Arrow /></a>
        </div>
        <div className="news">
          {news.map((n) => (
            <a key={n.title} href={n.href ?? "#"}>
              <SiteImage src={n.img} alt="" />
              <div className="meta"><span>{n.date}</span>/<span>{n.min}</span>/<span>{n.cat}</span></div>
              <h3>{n.title}</h3>
            </a>
          ))}
        </div>
      </section>

      <Footnotes />
    </>
  );
}
