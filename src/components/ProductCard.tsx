/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Product } from "@/content/home";
import { Arrow } from "./Icons";

export function ProductCard({ product: p, detail = false }: { product: Product; detail?: boolean }) {
  // Op de productpagina zelf verwijst de hoofdknop naar contact, elders naar de productpagina.
  const href = p.key === "battery" ? "/products/battery" : `/products/heatpumps#${p.key}`;
  const media = (
    <div className={p.photo ? "media photo" : "media"}>
      <img src={p.img} alt={p.label} />
    </div>
  );

  return (
    <div className={`prod ${p.key}`} id={p.key}>
      {p.imageLeft && media}
      <div className="txt">
        <div className="label">{p.label}</div>
        <h3>{p.title}</h3>
        <div className="sub">{p.sub}</div>
        <div className="btns">
          <Link className="btn btn-cta" href={detail ? "/contact" : href}>{detail ? "Request a free quote" : p.cta}</Link>
          <Link className="btn btn-ghost" href="/contact">Build your own <Arrow /></Link>
        </div>
        <div className="specs">
          {p.specs.map((s) => (
            <div key={s.small}>
              <small>{s.small}</small>
              <b>{s.value}</b>
            </div>
          ))}
        </div>
      </div>
      {!p.imageLeft && media}
    </div>
  );
}
