import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Practical answers about commissioning Dilek Yavuz, timing, cost, exhibitions and buying an original painting.",
};

export default function InfoPage() {
  return (
    <main className="pt-24 md:pt-32">
      <header className="mx-auto grid max-w-page gap-8 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h1 className="display text-[clamp(3.2rem,7vw,6.2rem)]">A few good questions.</h1>
        <p className="measure text-[1.125rem]">
          Choosing something personal should feel like a conversation. If your question is not here, write to the studio.
        </p>
      </header>
      <div className="mx-auto mt-12 max-w-page border-t border-line px-5 md:px-8">
        {faqs.map((item) => (
          <details key={item.question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left text-[1.15rem] md:text-2xl">
              {item.question}
              <span aria-hidden="true" className="text-clay group-open:hidden">
                +
              </span>
              <span aria-hidden="true" className="hidden text-clay group-open:inline">
                –
              </span>
            </summary>
            <p className="measure pb-6 text-[1.0625rem] text-ink">{item.answer}</p>
          </details>
        ))}
      </div>
      <div className="mx-auto flex max-w-page flex-col gap-5 px-5 py-16 md:flex-row md:items-center md:px-8">
        <Link href="/commissions" className="btn">
          Start a commission
        </Link>
        <Link href="/contact" className="btn-line">
          Ask about a painting
        </Link>
      </div>
    </main>
  );
}
