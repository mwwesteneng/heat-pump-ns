import Link from "next/link";
import { Arrow } from "./Icons";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  return (
    <>
      <div className="topbar">
        <Link href="/grant-check">
          Get £7,500 off a heat pump with the Boiler Upgrade Scheme
          <Arrow />
        </Link>
      </div>
      <nav className={solid ? "nav solid" : "nav"}>
        <div className="wrap">
          <Link className="logo" href="/">
            <Logo />
          </Link>
          <NavMenu />
          <div className="right">
            <Link className="login" href="/contact">Contact</Link>
            <Link className="btn btn-cta btn-sm" href="/quote">Get a quick estimate</Link>
          </div>
        </div>
      </nav>
    </>
  );
}
