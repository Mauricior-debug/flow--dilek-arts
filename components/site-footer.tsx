import Link from "next/link";
import { Mark } from "./mark";

const links = [
  { href: "/#gallery", label: "Gallery" },
  { href: "/work", label: "Works" },
  { href: "/artist", label: "Artist" },
  { href: "/commissions", label: "Commissions" },
  { href: "/info", label: "Questions" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-16 md:grid-cols-[1.3fr_0.8fr_1fr] md:px-8 md:py-20">
        <div>
          <Mark className="h-12 w-auto" />
          <p className="measure mt-6 text-[1.0625rem]">A little colour. A deeper connection.</p>
          <p className="mt-3 text-muted">Independent artist · London</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-clay">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="measure text-[1.0625rem]">
          Original paintings and personal commissions for homes, collections and rooms across the United Kingdom.
        </p>
      </div>
      <div className="mx-auto flex max-w-page flex-col gap-2 border-t border-line px-5 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} DILEK ARTS</p>
        <p>United Kingdom</p>
      </div>
    </footer>
  );
}
