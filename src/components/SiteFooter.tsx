/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { certs } from "@/content/home";
import { GroupCompanies } from "./GroupCompanies";
import { Logo } from "./Logo";

const columns = [
  { title: "About us", links: ["Our story", "News", "Customer stories", "Visit us", "Home visit"] },
  { title: "Business", links: ["For business", "Become an installation partner", "Careers"] },
  { title: "Help", links: ["Help centre", "Need help?", "Contact"] },
];

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="top">
          <div>
            <Link className="logo" href="/"><Logo /></Link>
            <div className="apps"><a href="#">App Store</a><a href="#">Google Play</a></div>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l}><Link href={l === "Contact" ? "/contact" : "#"}>{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <GroupCompanies />
        <div className="bottom">
          <div className="links">
            <a href="#">Terms and conditions</a>
            <a href="#">Privacy policy</a>
            <a href="#">Responsible disclosure</a>
            <a href="#">Cookie settings</a>
          </div>
          <div className="certs">
            {certs.map((c) => <img key={c.alt} src={c.src} alt={c.alt} />)}
          </div>
        </div>
      </div>
    </footer>
  );
}
