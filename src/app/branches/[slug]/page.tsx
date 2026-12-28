import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Branded } from "@/components/Branded";
import { FlyerCard } from "@/components/FlyerCard";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteImage } from "@/components/SiteImage";
import { branches } from "@/content/branches";

export function generateStaticParams() {
  return branches.map(({ slug }) => ({ slug }));
}

async function getBranch(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return branches.find((b) => b.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/branches/[slug]">): Promise<Metadata> {
  const { name } = await getBranch(params);
  return { title: `Heat pumps in ${name} | Heat Pumps RUS`, description: `Advice on heat pumps for homes in ${name}.` };
}

export default async function BranchPage({ params }: PageProps<"/branches/[slug]">) {
  const { name, slug } = await getBranch(params);
  return (
    <>
      <SiteHeader solid />
      <main>
        <div className="wrap coming">
          <div>
            <div className="kicker"><Branded text="Heat Pumps NW" /> {name}</div>
            <h1>Heat pumps in {name}</h1>
            <p className="lead">
              Thinking about a heat pump for your home in {name}? Tell us about your home and we will help you work out
              which system fits and whether you could use the Boiler Upgrade Scheme.
            </p>
            <div className="btns">
              <Link className="btn btn-cta" href="/quote">Get a quick estimate</Link>
              <Link className="btn btn-ghost" href="/products/heatpumps">View heat pumps</Link>
            </div>
            <p className="branch-back"><Link href="/branches">All branches</Link></p>
          </div>
          <SiteImage src="/images/rijtjeshuizen.jpg" alt="Row of terraced houses" />
        </div>
        <FlyerCard slug={slug} />
      </main>
    </>
  );
}
