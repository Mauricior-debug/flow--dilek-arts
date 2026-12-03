import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "The artist",
  description:
    "Dilek Yavuz is a self-taught artist whose practice began in 2018. Dilek Arts is her one-person studio in London, making original paintings and commissions.",
};

const people = [
  {
    number: "01",
    title: "First-time art buyers",
    text: "You do not need gallery language. You only need to know which work holds your attention, and where you imagine living with it.",
  },
  {
    number: "02",
    title: "Collectors",
    text: "A finished one-of-one painting, with its own colour and presence, for a collection or a wall that needs a focal point.",
  },
  {
    number: "03",
    title: "Interior-led buyers",
    text: "An original considered against the scale, palette and atmosphere of a home, workspace or design project.",
  },
  {
    number: "04",
    title: "Commission clients",
    text: "A particular room, size, colour, subject or personal idea, developed directly with Dilek.",
  },
];

export default function ArtistPage() {
  return (
    <main className="pt-24 md:pt-28">
      <header className="mx-auto grid max-w-page gap-8 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <h1 className="display text-[clamp(3.4rem,8vw,7rem)]">
          An instinct
          <br /> for <em className="text-clay">colour.</em>
        </h1>
        <p className="measure pb-2 text-[1.125rem]">
          Dilek is a self-taught artist whose painting practice began in 2018. Working across portraits, abstracts and
          botanicals, she follows the expressive possibilities of colour, texture and mark-making.
        </p>
      </header>

      <figure className="mx-auto mt-12 max-w-[1440px] px-5 md:mt-16 md:px-8">
        <Image
          src={photos.studio.src}
          alt={photos.studio.alt}
          width={photos.studio.width}
          height={photos.studio.height}
          priority
          className="h-[68vw] max-h-[720px] w-full object-cover object-[72%_center] md:h-auto md:max-h-[640px]"
        />
        <figcaption className="mt-3 flex justify-between gap-4 text-sm text-muted">
          <span>Dilek Yavuz in the studio</span>
          <span>Oil, acrylic, watercolour</span>
        </figcaption>
      </figure>

      <section className="mx-auto grid max-w-page gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="display text-4xl md:text-5xl">Made by one artist, from first mark to finished painting.</h2>
        <div className="measure space-y-5 text-[1.0625rem]">
          <p>
            Dilek Arts is a one-person studio led by Dilek Yavuz. The person you speak to is the person making the work.
            There is no sales team between you and the studio.
          </p>
          <p>
            Some pieces begin freely and are available as completed originals. Others start with a conversation about a
            room, a palette, a subject or an idea that matters to the person commissioning it. No print run replaces the
            original. Once a painting is sold, that exact work is no longer available.
          </p>
          <p>Oil · Acrylic · Watercolour</p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <p className="kicker">Where they work</p>
          <h2 className="display mt-4 max-w-[16ch] text-[clamp(2.6rem,5vw,4.4rem)]">
            London studio. Rooms across the UK.
          </h2>
        </div>
        <figure className="mx-auto mt-8 max-w-[1440px] px-5 md:px-8">
          <Image
            src={photos.whereTheyWork.src}
            alt={photos.whereTheyWork.alt}
            width={photos.whereTheyWork.width}
            height={photos.whereTheyWork.height}
            className="h-auto max-h-[760px] w-full object-cover"
          />
          <figcaption className="measure mt-4 text-sm text-muted">
            Dilek paints from her own studio and works with private buyers, collectors and interior-led clients across
            the United Kingdom.
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
        <h2 className="display max-w-[16ch] text-[clamp(2.6rem,5vw,4.4rem)]">For people looking beyond generic wall décor.</h2>
        <ol className="mt-10 border-t border-line">
          {people.map((item) => (
            <li key={item.number} className="grid gap-3 border-b border-line py-7 md:grid-cols-[5rem_16rem_1fr] md:gap-8">
              <span className="kicker">{item.number}</span>
              <h3 className="display text-3xl">{item.title}</h3>
              <p className="max-w-[48ch] text-[1.0625rem]">{item.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/commissions" className="btn mt-10">
          Let’s talk art
        </Link>
      </section>
    </main>
  );
}
