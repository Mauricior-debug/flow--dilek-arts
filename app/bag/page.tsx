"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/format";

export default function BagPage() {
  const { lines, total, remove } = useCart();
  const works = lines.map((line) => `${line.title} (${formatPrice(line.pricePence)})`);

  return (
    <main className="pt-24 md:pt-32">
      <header className="mx-auto max-w-page px-5 md:px-8">
        <p className="kicker">Bag</p>
        <h1 className="display mt-3 text-[clamp(3.2rem,7vw,6rem)]">Review</h1>
      </header>
      <section className="mx-auto grid max-w-page gap-14 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1fr_1fr]">
        <div>
          {lines.length === 0 ? (
            <div>
              <p className="measure text-[1.0625rem]">Your bag is empty.</p>
              <Link href="/#gallery" className="btn mt-8">
                Enter the gallery
              </Link>
            </div>
          ) : (
            <ul className="border-t border-line">
              {lines.map((line) => (
                <li key={line.slug} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5">
                  <Image src={line.image} alt="" width={160} height={160} className="h-24 w-full object-contain" />
                  <div>
                    <Link href={`/work/${line.slug}`} className="display text-3xl">
                      {line.title}
                    </Link>
                    <p className="mt-2 text-sm text-muted">{line.summary}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <p>{formatPrice(line.pricePence)}</p>
                      <button className="text-sm underline underline-offset-4" onClick={() => remove(line.slug)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
              <li className="flex items-baseline justify-between py-6">
                <span className="kicker">Total</span>
                <span className="display text-4xl">{formatPrice(total)}</span>
              </li>
            </ul>
          )}
          <p className="mt-4 max-w-md text-sm text-muted">
            There is no card checkout on this preview. An enquiry reserves nothing until Dilek confirms the piece.
          </p>
        </div>
        <div>
          <h2 className="display text-4xl">Enquire to buy</h2>
          <p className="measure mt-4 text-[1.0625rem]">
            Prepare a note with the works in your bag. It is not sent automatically.
          </p>
          <div className="mt-8">
            <Suspense fallback={<p>Loading the form…</p>}>
              <EnquiryForm id="bag" works={works} defaultInterest="An available original" />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
