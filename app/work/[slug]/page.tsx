import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { artworks, getAdjacent, getArtwork } from "@/lib/artworks";

type Params = { slug: string };

export function generateStaticParams() {
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtwork(slug);
  if (!artwork) return { title: "Painting" };
  return {
    title: artwork.title,
    description: artwork.summary,
    openGraph: {
      title: `${artwork.title} — Dilek Arts`,
      description: artwork.summary,
      images: [{ url: artwork.image, alt: artwork.title }],
    },
  };
}

export default async function ArtworkPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const artwork = getArtwork(slug);
  if (!artwork) notFound();
  const { previous, next } = getAdjacent(artwork.slug);

  return (
    <>
      <ProductDetail artwork={artwork} />
      <nav className="mx-auto flex max-w-page items-center justify-between gap-6 px-5 py-10 md:px-8" aria-label="More paintings">
        <Link href={`/work/${previous.slug}`} className="btn-line">
          ← {previous.title}
        </Link>
        <Link href={`/work/${next.slug}`} className="btn-line">
          {next.title} →
        </Link>
      </nav>
    </>
  );
}
