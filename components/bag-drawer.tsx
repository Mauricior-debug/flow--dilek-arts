"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { formatPrice } from "@/lib/format";
import { useCart } from "./cart-provider";

export function BagDrawer() {
  const { lines, total, isOpen, closeBag, remove } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBag();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeBag]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50"
          role="presentation"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: reduce ? 1 : 0 }}
        >
          <button className="absolute inset-0 bg-ink/30" aria-label="Close bag" onClick={closeBag} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper shadow-none"
            initial={{ x: reduce ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: reduce ? 0 : "100%" }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 id="bag-title" className="display text-3xl">
                Bag
              </h2>
              <button ref={closeRef} className="min-h-11 px-2 text-base" onClick={closeBag}>
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {lines.length === 0 ? (
                <p className="measure">Your bag is empty. The gallery is the place to begin.</p>
              ) : (
                <ul className="space-y-6">
                  {lines.map((line) => (
                    <li key={line.slug} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line pb-6">
                      <Image
                        src={line.image}
                        alt=""
                        width={160}
                        height={160}
                        className="h-24 w-full object-contain"
                      />
                      <div>
                        <p className="display text-2xl leading-none">{line.title}</p>
                        <p className="mt-2 text-sm text-muted">{line.summary}</p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <p>{formatPrice(line.pricePence)}</p>
                          <button className="text-sm underline underline-offset-4" onClick={() => remove(line.slug)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-line px-6 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="kicker">Total</span>
                <span className="display text-3xl">{formatPrice(total)}</span>
              </div>
              {lines.length > 0 ? (
                <Link href="/bag" className="btn w-full" onClick={closeBag}>
                  Review and enquire
                </Link>
              ) : (
                <Link href="/#gallery" className="btn w-full" onClick={closeBag}>
                  Enter the gallery
                </Link>
              )}
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
