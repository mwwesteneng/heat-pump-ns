/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";

export function ComingSoon({ title, text, img }: { title: string; text: string; img: string }) {
  return (
    <>
      <SiteHeader solid />
      <main className="wrap coming">
        <div>
          <span className="soon">Coming soon</span>
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          <div className="btns">
            <Link className="btn btn-cta" href="/contact">Ask us a question</Link>
            <Link className="btn btn-ghost" href="/products/heatpumps">View heat pumps</Link>
          </div>
        </div>
        <img src={img} alt="" />
      </main>
    </>
  );
}
