import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { artworks } from "@/lib/artworks";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "The collection",
  description: "Original paintings and studio studies by Dilek Yavuz. Portraits, abstracts and botanicals.",
};

export default function WorkPage() {
  const featured = artworks.find((artwork) => artwork.slug === "marilyn-monroe-3") ?? artworks[0];
  return (
    <main className="pt-24 md:pt-28">
      <header className="mx-auto flex max-w-page flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="kicker">The collection</p>
          <h1 className="display mt-3 text-[clamp(3.2rem,7vw,6rem)]">Works</h1>
        </div>
        <p className="measure text-[1.0625rem]">
          Originals and studio studies. Prices are the ones published for each painting. Studies are discussed directly.
        </p>
      </header>

      <section className="mx-auto mt-12 grid max-w-[1440px] items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <Link href={`/work/${featured.slug}`} className="block bg-[#fbfaf7] p-6 md:p-12">
          <Image
            src={featured.image}
            alt={featured.title}
            width={featured.width}
            height={featured.height}
            priority
            className="mx-auto max-h-[70vh] w-auto object-contain"
          />
        </Link>
        <div>
          <p className="kicker">{featured.category}</p>
          <h2 className="display mt-3 text-5xl md:text-6xl">
            <Link href={`/work/${featured.slug}`}>{featured.title}</Link>
          </h2>
          <p className="mt-4 text-[1.0625rem]">
            {featured.medium} · {featured.dimensions}
          </p>
          <p className="display mt-4 text-3xl">{formatPrice(featured.pricePence)}</p>
          <p className="measure mt-5">{featured.summary}</p>
          <Link href={`/work/${featured.slug}`} className="btn mt-8">
            Enter this painting
          </Link>
        </div>
      </section>

      <ol className="mx-auto mt-16 max-w-page border-t border-line px-5 md:px-8">
        {artworks.map((artwork, index) => (
          <li key={artwork.slug} className="border-b border-line">
            <Link
              href={`/work/${artwork.slug}`}
              className="grid grid-cols-[3.5rem_4.5rem_1fr] items-center gap-4 py-4 md:grid-cols-[4rem_5.5rem_1.4fr_1fr_auto] md:gap-6 md:py-5"
            >
              <span className="kicker">{String(index + 1).padStart(2, "0")}</span>
              <Image
                src={artwork.image}
                alt=""
                width={120}
                height={120}
                className="h-16 w-16 object-contain md:h-20 md:w-20"
              />
              <span>
                <span className="display block text-3xl md:text-4xl">{artwork.title}</span>
                <span className="mt-1 block text-sm text-muted md:hidden">
                  {artwork.medium} · {formatPrice(artwork.pricePence)}
                </span>
              </span>
              <span className="hidden text-[1.02rem] md:block">
                {artwork.medium}
                <span className="mt-1 block text-sm text-muted">{artwork.dimensions}</span>
              </span>
              <span className="hidden text-right md:block">{formatPrice(artwork.pricePence)}</span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mx-auto max-w-page px-5 py-12 md:px-8">
        <Link href="/#gallery" className="btn-line">
          Walk the gallery
        </Link>
      </p>
    </main>
  );
}
