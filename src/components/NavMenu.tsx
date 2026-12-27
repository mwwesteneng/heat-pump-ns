"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mainLinks, productPages } from "@/content/navigation";
import { Branded } from "./Branded";
import { Chevron } from "./Icons";

// Menu met uitklaplijst (desktop) en hamburgermenu (mobiel).
// Sluit bij een klik op een link, een klik ernaast en met Escape.
export function NavMenu() {
  const [open, setOpen] = useState<"products" | "mobile" | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const productsButton = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      (open === "mobile" ? burger : productsButton).current?.focus();
      setOpen(null);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const productLinks = productPages.map((p) => (
    <li key={p.href}>
      <Link href={p.href} onClick={close}>{p.title}{p.soon && <span className="soon">Soon</span>}</Link>
    </li>
  ));
  const otherLinks = mainLinks.map((l) => (
    <li key={l.href}><Link href={l.href} onClick={close}><Branded text={l.title} /></Link></li>
  ));

  return (
    <div className="nav-menu" ref={root}>
      <ul className="nav-links">
        <li>
          <button
            ref={productsButton} type="button" aria-expanded={open === "products"} aria-controls="products-menu"
            onClick={() => setOpen(open === "products" ? null : "products")}
          >
            Products <Chevron />
          </button>
          <ul id="products-menu" className="nav-drop" hidden={open !== "products"}>{productLinks}</ul>
        </li>
        {otherLinks}
      </ul>

      <button
        ref={burger} className="burger" type="button" aria-expanded={open === "mobile"} aria-controls="mobile-menu"
        aria-label={open === "mobile" ? "Close menu" : "Open menu"}
        onClick={() => setOpen(open === "mobile" ? null : "mobile")}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d={open === "mobile" ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>

      <div id="mobile-menu" className="nav-mobile" hidden={open !== "mobile"}>
        <p>Products</p>
        <ul className="sub">{productLinks}</ul>
        <ul>
          {otherLinks}
          <li><Link href="/contact" onClick={close}>Contact</Link></li>
        </ul>
        <Link className="btn btn-cta" href="/contact" onClick={close}>Book a consultation</Link>
      </div>
    </div>
  );
}
