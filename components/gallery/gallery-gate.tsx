"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

const Gallery = dynamic(() => import("./gallery").then((mod) => mod.Gallery), {
  ssr: false,
  loading: () => (
    <section className="flex h-[100svh] flex-col items-center justify-center bg-paper px-6 text-center">
      <Image src="/brand/logo.png" alt="Dilek Arts" width={800} height={267} priority className="h-14 w-auto" />
      <h1 className="sr-only">Dilek Arts. Original paintings by Dilek Yavuz.</h1>
      <p className="kicker mt-8">Opening the gallery</p>
    </section>
  ),
});

export function GalleryGate() {
  return <Gallery />;
}
