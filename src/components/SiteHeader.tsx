import Link from "next/link";
import { Arrow, Chevron } from "./Icons";
import { Logo } from "./Logo";

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  return (
    <>
      <div className="topbar">
        <Link href="/contact">
          The heat pump grant drops on 1 January. Sign your quote in 2026 and get up to €1,680 more in grants
          <Arrow />
        </Link>
      </div>
      <nav className={solid ? "nav solid" : "nav"}>
        <div className="wrap">
          <Link className="logo" href="/">
            <Logo />
          </Link>
          <ul>
            <li>Products <Chevron /></li>
            <li>About us <Chevron /></li>
            <li>Why Heat Pump NS</li>
            <li>Careers <span className="badge">9</span></li>
          </ul>
          <div className="right">
            <Link className="login" href="/contact">Contact</Link>
            <Link className="btn btn-cta btn-sm" href="/contact">Book a consultation</Link>
          </div>
        </div>
      </nav>
    </>
  );
}
