"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark } from "./mark";
import { useCart } from "./cart-provider";

const links = [
  { href: "/#gallery", label: "Gallery" },
  { href: "/artist", label: "Artist" },
  { href: "/commissions", label: "Commissions" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, openBag } = useCart();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(pathname !== "/");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      if (pathname !== "/") {
        setSolid(true);
        return;
      }
      const track = document.getElementById("gallery-track");
      if (!track) {
        setSolid(window.scrollY > 12);
        return;
      }
      const end = track.offsetTop + track.offsetHeight - window.innerHeight * 0.55;
      setSolid(window.scrollY > end);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bar = solid || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 ${bar ? "border-b border-line bg-paper" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-8">
        <Link href="/" aria-label="Dilek Arts, home" className="shrink-0">
          <Mark priority className="h-9 w-auto md:h-11" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => {
            const active = link.href.startsWith("/#") ? pathname === "/" : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-base ${active ? "underline decoration-clay decoration-1 underline-offset-8" : "hover:text-clay"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-4 md:gap-6">
          <button className="min-h-11 text-base" onClick={openBag}>
            Bag{count > 0 ? ` ${count}` : ""}
          </button>
          <button className="min-h-11 text-base md:hidden" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="fixed inset-x-0 bottom-0 top-16 z-50 bg-paper px-6 py-10 md:hidden" aria-label="Mobile">
          <ul className="space-y-5">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="display block text-5xl" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/work" className="display block text-5xl" onClick={() => setOpen(false)}>
                Works
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
