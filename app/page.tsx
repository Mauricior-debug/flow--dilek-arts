import Image from "next/image";
import Link from "next/link";
import { GalleryGate } from "@/components/gallery/gallery-gate";
import { photos } from "@/lib/photos";

const expressions = [
  {
    number: "01",
    title: "Portraits",
    text: "Expressive faces, bold contrasts and the details that draw you back.",
  },
  {
    number: "02",
    title: "Abstracts",
    text: "Colour, texture and mark-making, from a compact study to a long seascape.",
  },
  {
    number: "03",
    title: "Botanicals",
    text: "Flowers and still lives painted by hand, for a wall that needs a living subject.",
  },
];

export default function HomePage() {
  return (
    <main>
      <GalleryGate />

      <section className="mx-auto grid max-w-page items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="kicker">The work</p>
          <h2 className="display mt-4 text-[clamp(2.8rem,5vw,4.6rem)]">
            Different expressions. One personal approach.
          </h2>
          <p className="measure mt-6 text-[1.0625rem]">
            Explore examples of Dilek’s work. Notice the colours, subjects and textures you connect with. A commission
            often starts there.
          </p>
          <ol className="mt-10 border-t border-line">
            {expressions.map((item) => (
              <li key={item.number} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-5">
                <span className="kicker pt-2">{item.number}</span>
                <div>
                  <h3 className="display text-3xl">{item.title}</h3>
                  <p className="mt-2 max-w-[42ch] text-[1.05rem]">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/work" className="btn-line mt-8">
            See the collection
          </Link>
        </div>
        <figure>
          <Image
            src={photos.theWork.src}
            alt={photos.theWork.alt}
            width={photos.theWork.width}
            height={photos.theWork.height}
            className="h-auto w-full object-cover"
          />
        </figure>
      </section>

      <section className="mx-auto grid max-w-page items-center gap-10 px-5 pb-20 md:px-8 md:pb-28 lg:grid-cols-12 lg:gap-12">
        <figure className="lg:col-span-7">
          <Image
            src={photos.homeOpening.src}
            alt={photos.homeOpening.alt}
            width={photos.homeOpening.width}
            height={photos.homeOpening.height}
            className="h-auto w-full object-cover"
          />
        </figure>
        <div className="lg:col-span-5">
          <p className="kicker">The studio</p>
          <h2 className="display mt-4 text-[clamp(2.6rem,4.5vw,4.2rem)]">
            Created by hand. Chosen by feeling.
          </h2>
          <p className="measure mt-6 text-[1.0625rem]">
            The right artwork can change how a space feels. It can bring energy, hold a memory, or simply make you
            pause. At Dilek Arts, colour, texture and character are at the heart of the work.
          </p>
          <Link href="/artist" className="btn mt-8">
            Meet Dilek
          </Link>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-col gap-8 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-8 md:py-24">
          <div className="max-w-[20ch]">
            <p className="kicker">Commissions</p>
            <h2 className="display mt-4 text-[clamp(2.8rem,5vw,4.8rem)]">
              Your space. Your <em className="text-clay">story.</em>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-[1.0625rem]">
              A favourite colour. A meaningful subject. A wall waiting for something of its own. A commission begins
              with what matters to you.
            </p>
            <Link href="/commissions" className="btn mt-8">
              Let’s talk art
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
