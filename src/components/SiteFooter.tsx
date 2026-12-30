import Link from "next/link";
import { productPages } from "@/content/navigation";
import { GroupCompanies } from "./GroupCompanies";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const columns = [
  { title: "Products", links: productPages.map((p) => ({ title: p.title, href: p.href })) },
  { title: "Business", links: [{ title: "For business", href: "#" }, { title: "Become an installation partner", href: "#" }] },
  { title: "Help", links: [{ title: "Learn", href: "/learn" }, { title: "Can I get the grant?", href: "/grant-check" }, { title: "Get ready for your survey", href: "/survey-guide" }, { title: "Contact", href: "/contact" }] },
];

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="top">
          <div>
            <Link className="logo" href="/"><Logo /></Link>
            <SocialLinks />
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l.title}><Link href={l.href}>{l.title}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <GroupCompanies />
        <div className="bottom">
          <div className="links">
            <a href="#">Responsible disclosure</a>
            <a href="#">Cookie settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
