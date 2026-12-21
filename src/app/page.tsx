/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Countdown } from "@/components/Countdown";
import { HeroVideo } from "@/components/HeroVideo";
import { Arrow, Chevron, Star } from "@/components/Icons";
import { ProductCard } from "@/components/ProductCard";
import { SiteHeader } from "@/components/SiteHeader";
import {
  ecoImage, ecosystem, hero, news, partners, products, promoImage,
  reviewVideos, services, solutions, subsidyImage,
} from "@/content/home";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <header className="hero">
        <img className="poster" src={hero.poster} alt="" />
        {hero.video && <HeroVideo />}
        <div className="hero-inner wrap">
          <div className="rating">
            4.3 <span>out of 5</span>
            <div className="stars">
              {[0, 1, 2, 3].map((i) => <i key={i}><Star /></i>)}
              <i style={{ background: "linear-gradient(90deg,#00b67a 50%,#dcdce6 50%)" }}><Star /></i>
            </div>
            4.208 <span>reviews</span>
          </div>
          <h1>The future<br />is electric</h1>
          <p>Smart heating, powerful cooling and control over your energy</p>
          <div className="btns">
            <Link className="btn btn-cta" href="/contact">Lock in your grant now</Link>
            <a className="btn btn-ghost-light" href="#oplossingen">Explore our solutions</a>
          </div>
        </div>
      </header>

      <section className="subsidy wrap">
        <div className="card">
          <div className="txt">
            <Countdown />
            <h2>Secure your higher grant</h2>
            <p>
              From 2027 the heat pump grant will be reduced. With proof of purchase from 2026 you keep your right to
              the higher grant amounts, even if installation takes place in 2027. An online quote from Heat Pump NS
              meets this requirement and is completely non-binding. You are not tied to anything and decide after an
              advice call whether to go ahead.
            </p>
            <Link className="btn btn-cta" href="/contact">Request a free quote</Link>
          </div>
          <div className="img"><img src={subsidyImage} alt="Example of a non-binding quote" /></div>
        </div>
      </section>

      <div className="wrap usps">
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 21V4m0 0h11l-2 4 2 4H5" /></svg>
          Designed with care
        </div>
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></svg>
          Everything arranged, from advice to installation
        </div>
        <div>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 10v11H4V10h3zm0 0l4-7c1.5 0 2.5 1 2 3l-1 4h6.5a2 2 0 012 2.3l-1.2 7A2 2 0 0117.3 21H7" /></svg>
          20,000+ happy customers
        </div>
      </div>

      <section className="promo wrap">
        <div className="card">
          <img src={promoImage} alt="Heat pumps installed at a home" />
          <div className="txt">
            <h2>More storage, more savings.</h2>
            <p>
              Combine HomeBattery with one of our heat pumps and get an extra bundle discount. Choose the 18.6 kWh
              battery and you get an additional discount on your complete system.
            </p>
            <Link className="btn btn-ghost" href="/contact">Discover HomeBattery <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="section wrap" id="oplossingen">
        <h2 className="center">Solutions for your home</h2>
        <div className="sol">
          {solutions.map((s) => (
            <a key={s.title} href="#">
              <img src={s.img} alt="" />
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

      <section className="section wrap" style={{ paddingTop: "4rem" }}>
        <h2 className="center">Our services</h2>
        <div className="serv">
          {services.map((s) => (
            <a key={s.name} href="#">
              <img src={s.img} alt="" />
              <h3>{s.title}</h3>
              <p>{s.name}</p>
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
              The Heat Pump NS ecosystem is the complete solution for home energy. Make your home more sustainable step
              by step, with every product making your system even better.
            </p>
            {ecosystem.map((e, i) => (
              <details key={e.title} className="acc" name="eco" open={i === 0}>
                <summary><span className="num">{i + 1}</span>{e.title}<Chevron className="chev" /></summary>
                <p>{e.text}</p>
              </details>
            ))}
          </div>
          <img src={ecoImage} alt="Aerial view of a residential neighbourhood" />
        </div>
      </section>

      <section className="section wrap">
        <div className="news-head">
          <h2>Latest news</h2>
          <a className="btn btn-ghost btn-sm" href="#">More news <Arrow /></a>
        </div>
        <div className="news">
          {news.map((n) => (
            <a key={n.title} href="#">
              <img src={n.img} alt="" />
              <div className="meta"><span>{n.date}</span>/<span>{n.min}</span>/<span>{n.cat}</span></div>
              <h3>{n.title}</h3>
            </a>
          ))}
        </div>
      </section>

      <section className="section wrap reviews">
        <h2 className="center">Over 20,000 households trust Heat Pump NS</h2>
        <div className="vids">
          {reviewVideos.map((src) => (
            <div key={src} className="vid">
              <img src={src} alt="" />
              <span className="play"><svg viewBox="0 0 24 24"><path d="M5 3l16 9-16 9z" /></svg></span>
            </div>
          ))}
        </div>
        <div className="tp"><a className="btn btn-ghost" href="#">Read all reviews on Trustpilot</a></div>
      </section>

      <section className="section wrap">
        <h2 className="center">Partners we are proud of</h2>
        <div className="partners">
          {partners.map((p) => <img key={p.alt} src={p.src} alt={p.alt} />)}
        </div>
      </section>

      <section className="wrap notes">
        <ol>
          <li id="footnote-1">Indicative savings based on data from real Hybrid users, excluding the lowest and highest outliers.</li>
          <li id="footnote-2">Only products with a registered declaration of equivalence count towards the energy label.</li>
          <li>Going from label C to A is exactly two label steps and the most common upgrade: an average 4.7% increase in value.</li>
        </ol>
        <p>Images are for illustration only. No rights can be derived from them and the actual product may differ from the image.</p>
      </section>
    </>
  );
}
