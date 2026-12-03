"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/lib/artworks";
import { careCopy, deliveryCopy } from "@/lib/faqs";
import { formatPrice } from "@/lib/format";
import { useCart } from "../cart-provider";

const ViewInRoom = dynamic(() => import("./view-in-room").then((mod) => mod.ViewInRoom), { ssr: false });

type Edition = "original" | "print";
type Frame = "unframed" | "frame";

export function ProductDetail({ artwork }: { artwork: Artwork }) {
  const { add } = useCart();
  const [edition, setEdition] = useState<Edition>("original");
  const [surface, setSurface] = useState<"canvas" | "paper">("canvas");
  const [frame, setFrame] = useState<Frame>("unframed");
  const [signed, setSigned] = useState(false);
  const [room, setRoom] = useState(false);

  const canBuy = Boolean(
    artwork.pricePence && edition === "original" && surface === "canvas" && frame === "unframed",
  );

  const summary = useMemo(() => {
    const parts = [
      edition === "original" ? "Original" : "Open edition",
      surface === "canvas" ? "Canvas" : "320gsm",
      artwork.dimensions,
      frame === "frame" ? "Frame discussed" : "Unframed",
    ];
    if (edition === "print") parts.push(signed ? "Signed print" : "Unsigned print");
    return parts.join(" · ");
  }, [artwork.dimensions, edition, frame, signed, surface]);

  function chooseEdition(next: Edition) {
    setEdition(next);
    if (next === "print") setSurface("paper");
    if (next === "original") setSurface("canvas");
  }

  function chooseSurface(next: "canvas" | "paper") {
    setSurface(next);
    setEdition(next === "paper" ? "print" : "original");
  }

  const enquireHref = `/contact?work=${encodeURIComponent(artwork.title)}`;

  return (
    <article className="bg-paper pt-16 md:pt-20">
      <div className="lg:grid lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
        <div className="flex flex-col bg-[#fbfaf7] lg:sticky lg:top-0 lg:h-screen lg:pt-16">
          <div className="flex items-center justify-center px-6 py-8 lg:min-h-0 lg:flex-1 lg:px-12 lg:py-4">
            <Image
              src={artwork.image}
              alt={`${artwork.title}, ${artwork.medium}`}
              width={artwork.width}
              height={artwork.height}
              priority
              className="max-h-[38svh] w-auto max-w-full object-contain lg:max-h-full"
            />
          </div>
          <div className="flex items-center justify-between px-6 pb-6 md:px-12">
            <button className="btn-line" type="button" onClick={() => setRoom(true)}>
              View in room
            </button>
            <p className="text-sm text-muted">1 / 1</p>
          </div>
        </div>

        <div className="px-5 pb-16 pt-8 md:px-10 md:pt-16 lg:pr-14">
          <p className="kicker">{artwork.category}</p>
          <h1 className="display mt-4 text-[clamp(3rem,6vw,5.4rem)]">{artwork.title}</h1>
          <p className="display mt-4 text-3xl">{formatPrice(artwork.pricePence)}</p>
          <div className="mt-6 lg:hidden">
            <BuyControl
              artwork={artwork}
              canBuy={canBuy}
              summary={summary}
              enquireHref={enquireHref}
              onAdd={() =>
                add({
                  slug: artwork.slug,
                  title: artwork.title,
                  pricePence: artwork.pricePence ?? 0,
                  image: artwork.image,
                  summary,
                })
              }
            />
          </div>
          <p className="measure mt-6 text-[1.0625rem]">{artwork.summary}</p>
          <p className="mt-4 text-sm text-muted">
            {artwork.studioStudy
              ? "A studio study. Ask Dilek about size and availability."
              : "One painting, one owner. Once the original is sold, that exact work is no longer available."}
          </p>

          <fieldset className="mt-10">
            <legend className="kicker">Edition</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip pressed={edition === "original"} onClick={() => chooseEdition("original")}>
                Original
              </Chip>
              <Chip pressed={edition === "print"} onClick={() => chooseEdition("print")}>
                Open edition
              </Chip>
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="kicker">Paper</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip pressed={surface === "canvas"} onClick={() => chooseSurface("canvas")}>
                Canvas
              </Chip>
              <Chip pressed={surface === "paper"} onClick={() => chooseSurface("paper")}>
                320gsm
              </Chip>
            </div>
            <p className="mt-3 max-w-md text-sm text-muted">
              {surface === "canvas"
                ? "The original is painted on canvas."
                : "Open edition prints are museum grade giclée on heavyweight 320gsm paper. A separate print price is not listed."}
            </p>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="kicker">Size</legend>
            <div className="mt-3">
              <Chip pressed>{artwork.dimensions}</Chip>
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="kicker">Signature</legend>
            {edition === "original" ? (
              <p className="mt-3 max-w-md text-[1.02rem]">The artist’s hand is in the paint.</p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                <Chip pressed={!signed} onClick={() => setSigned(false)}>
                  Unsigned
                </Chip>
                <Chip pressed={signed} onClick={() => setSigned(true)}>
                  Signed
                </Chip>
              </div>
            )}
          </fieldset>

          <fieldset className="mt-8">
            <legend className="kicker">Frame</legend>
            <div className="mt-3 flex gap-3">
              <FrameThumb artwork={artwork} label="Unframed" pressed={frame === "unframed"} framed={false} onClick={() => setFrame("unframed")} />
              <FrameThumb artwork={artwork} label="Simple frame" pressed={frame === "frame"} framed onClick={() => setFrame("frame")} />
            </div>
            {frame === "frame" ? (
              <p className="mt-3 max-w-md text-sm text-muted">Framing is discussed with the studio. It is not priced here.</p>
            ) : null}
          </fieldset>

          <div className="mt-10 hidden lg:block">
            <BuyControl artwork={artwork} canBuy={canBuy} summary={summary} enquireHref={enquireHref} onAdd={() => add({
              slug: artwork.slug,
              title: artwork.title,
              pricePence: artwork.pricePence ?? 0,
              image: artwork.image,
              summary,
            })} />
          </div>

          <div className="mt-12 divide-y divide-line border-y border-line">
            <details className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between py-3 text-base">
                Paper and sizes
                <span aria-hidden="true" className="text-clay group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-clay group-open:inline">–</span>
              </summary>
              <div className="measure pb-5 text-[1.02rem] text-muted">
                <p>Listed size: {artwork.dimensions}.</p>
                <p className="mt-3">
                  Originals are on canvas. Open edition prints, where agreed, are giclée on 320gsm paper. No other sizes are listed for this work.
                </p>
              </div>
            </details>
            <details className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between py-3 text-base">
                Delivery
                <span aria-hidden="true" className="text-clay group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-clay group-open:inline">–</span>
              </summary>
              <div className="measure space-y-3 pb-5 text-[1.02rem] text-muted">
                {deliveryCopy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
            <details className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between py-3 text-base">
                Returns and care
                <span aria-hidden="true" className="text-clay group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-clay group-open:inline">–</span>
              </summary>
              <div className="measure space-y-3 pb-5 text-[1.02rem] text-muted">
                <p>
                  The studio has not published a separate returns window. Originals are one of one, so ask about a piece before you reserve it if you need time to decide.
                </p>
                <p>{careCopy}</p>
              </div>
            </details>
          </div>

          <p className="mt-8">
            <Link href={enquireHref} className="btn-line">
              Ask about this painting
            </Link>
          </p>
        </div>
      </div>

      {room ? <ViewInRoom artwork={artwork} onClose={() => setRoom(false)} /> : null}
    </article>
  );
}

function BuyControl({
  artwork,
  canBuy,
  summary,
  enquireHref,
  onAdd,
}: {
  artwork: Artwork;
  canBuy: boolean;
  summary: string;
  enquireHref: string;
  onAdd: () => void;
}) {
  if (canBuy) {
    return (
      <button className="btn w-full" type="button" onClick={onAdd}>
        Add to bag · {formatPrice(artwork.pricePence)}
      </button>
    );
  }
  return (
    <Link href={`${enquireHref}&note=${encodeURIComponent(summary)}`} className="btn w-full">
      Enquire to buy
    </Link>
  );
}

function Chip({
  children,
  pressed,
  onClick,
}: {
  children: React.ReactNode;
  pressed: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-11 border px-3 text-sm ${pressed ? "border-ink bg-ink text-paper" : "border-line bg-transparent text-ink"}`}
    >
      {children}
    </button>
  );
}

function FrameThumb({
  artwork,
  label,
  pressed,
  framed,
  onClick,
}: {
  artwork: Artwork;
  label: string;
  pressed: boolean;
  framed: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={pressed} className="w-24 text-left">
      <span className={`block bg-[#fbfaf7] p-2 ${framed ? "border-[6px] border-ink" : "border border-line"} ${pressed ? "outline outline-1 outline-offset-2 outline-clay" : ""}`}>
        <Image src={artwork.image} alt="" width={160} height={160} className="aspect-square w-full object-contain" />
      </span>
      <span className="mt-2 block text-xs">{label}</span>
    </button>
  );
}
