"use client";

import { Component, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { OPENING_SLUG, artworks, artworkIndex } from "@/lib/artworks";
import { formatPrice } from "@/lib/format";
import { Mark } from "../mark";
import { GalleryScene } from "./scene";

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ children: React.ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function Loader({ progress }: { progress: number }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-paper px-6 text-center">
      <Mark className="h-14 w-auto" />
      <p className="kicker mt-8">Opening the gallery</p>
      <div className="mt-5 h-px w-40 bg-line" aria-hidden="true">
        <div className="h-px bg-clay" style={{ width: `${Math.min(100, Math.max(8, progress))}%` }} />
      </div>
    </div>
  );
}

export function Gallery() {
  const router = useRouter();
  const reduce = useReducedMotion() ?? false;
  const opening = artworkIndex(OPENING_SLUG);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(opening);
  const hoverRef = useRef<string | null>(null);
  const draggedRef = useRef(false);
  const leavingRef = useRef<string | null>(null);
  const compactRef = useRef(false);
  const strafeRef = useRef(0);
  const walkRef = useRef(0);
  const [active, setActive] = useState(opening);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [hint, setHint] = useState(true);
  const [leaving, setLeaving] = useState<string | null>(null);
  const { progress } = useProgress();
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const apply = () => {
      compactRef.current = query.matches;
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    setWebgl(hasWebGL());
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduce) return;
    const total = track.offsetHeight - window.innerHeight;
    if (total <= 0) return;
    const top = track.offsetTop + (opening / (artworks.length - 1)) * total;
    window.scrollTo({ top, behavior: "auto" });
  }, [opening, reduce, webgl]);

  useEffect(() => {
    if (reduce) return;
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const total = track.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const rect = track.getBoundingClientRect();
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      progressRef.current = (scrolled / total) * (artworks.length - 1);
      const next = Math.round(progressRef.current);
      setActive((current) => (current === next ? current : next));
      if (Math.abs(progressRef.current - opening) > 0.45) setHint(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [opening, reduce]);

  const go = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(artworks.length - 1, index));
      setHint(false);
      if (reduce || !webgl) {
        progressRef.current = next;
        setActive(next);
        return;
      }
      const track = trackRef.current;
      if (!track) return;
      const total = track.offsetHeight - window.innerHeight;
      const top = track.offsetTop + (next / (artworks.length - 1)) * total;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [reduce, webgl],
  );

  const open = useCallback(
    (slug: string) => {
      if (leavingRef.current || draggedRef.current) return;
      leavingRef.current = slug;
      setLeaving(slug);
      window.setTimeout(() => router.push(`/work/${slug}`), reduce ? 0 : 720);
    },
    [reduce, router],
  );

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let tracking = false;
    const down = (event: PointerEvent) => {
      if ((event.target as HTMLElement).closest("a, button")) return;
      tracking = true;
      draggedRef.current = false;
      startX = event.clientX;
      startY = event.clientY;
      startScroll = window.scrollY;
    };
    const move = (event: PointerEvent) => {
      if (!tracking) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) < 8) return;
      draggedRef.current = true;
      setHint(false);
      if (reduce || !webgl) return;
      window.scrollTo(0, startScroll - dy - dx * 0.35);
    };
    const up = (event: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      if ((reduce || !webgl) && draggedRef.current) {
        const dx = event.clientX - startX;
        if (dx < -36) go(active + 1);
        if (dx > 36) go(active - 1);
      }
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 50);
    };
    element.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      element.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [active, go, reduce, webgl]);

  useEffect(() => {
    const typing = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || Boolean(target?.isContentEditable);
    };
    const onKey = (event: KeyboardEvent) => {
      if (typing(event)) return;
      const inside = Boolean(viewportRef.current?.contains(document.activeElement)) || document.activeElement === document.body;
      if (event.key === "w" || event.key === "W" || event.key === "ArrowUp") {
        event.preventDefault();
        walkRef.current = 1;
        setHint(false);
      } else if (event.key === "s" || event.key === "S" || event.key === "ArrowDown") {
        event.preventDefault();
        walkRef.current = -1;
        setHint(false);
      } else if (event.key === "a" || event.key === "A" || event.key === "ArrowLeft") {
        event.preventDefault();
        strafeRef.current = -1;
      } else if (event.key === "d" || event.key === "D" || event.key === "ArrowRight") {
        event.preventDefault();
        strafeRef.current = 1;
      } else if (event.key === "Enter" && inside) {
        event.preventDefault();
        open(artworks[Math.round(progressRef.current)].slug);
      }
    };
    const onUp = (event: KeyboardEvent) => {
      if (event.key === "w" || event.key === "W" || event.key === "ArrowUp" || event.key === "s" || event.key === "S" || event.key === "ArrowDown") {
        walkRef.current = 0;
      }
      if (event.key === "a" || event.key === "A" || event.key === "ArrowLeft" || event.key === "d" || event.key === "D" || event.key === "ArrowRight") {
        strafeRef.current = 0;
      }
    };
    let frame = 0;
    const tick = () => {
      if (walkRef.current !== 0) window.scrollBy(0, walkRef.current * (reduce ? 28 : 16));
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onUp);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onUp);
    };
  }, [open, reduce]);

  const artwork = artworks[active];
  const step = reduce || !webgl ? 0 : 48;
  const href = `/work/${artwork.slug}`;

  return (
    <div
      id="gallery-track"
      ref={trackRef}
      className="relative"
      style={{ height: `${100 + (artworks.length - 1) * step}vh` }}
    >
        <div ref={viewportRef} className="sticky top-0 h-[100svh] overflow-hidden bg-paper">
        <div
          id="gallery"
          tabIndex={0}
          role="region"
          aria-roledescription="gallery"
          aria-label="You are inside the Dilek Arts gallery. Scroll, drag, or hold the arrow keys to walk. Move the pointer to look around. A and D step toward the wall. Enter opens the centred painting."
          className="relative h-full outline-none"
        >
          {webgl ? (
            <SceneBoundary onFail={() => setWebgl(false)}>
              <Canvas
                className="h-full w-full"
                camera={{ fov: 58, near: 0.1, far: 120, position: [0, 1.5, 0] }}
                dpr={[1, reduce ? 1 : 1.5]}
                gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
                onCreated={({ gl }) => {
                  gl.toneMapping = THREE.NoToneMapping;
                  gl.outputColorSpace = THREE.SRGBColorSpace;
                  gl.setClearColor("#f7f4ee");
                  gl.domElement.style.cursor = "grab";
                }}
              >
                <Suspense fallback={null}>
                  <GalleryScene
                    progressRef={progressRef}
                    hoverRef={hoverRef}
                    draggedRef={draggedRef}
                  leavingRef={leavingRef}
                  compactRef={compactRef}
                  strafeRef={strafeRef}
                  reduce={reduce}
                    onOpen={open}
                    onReady={onReady}
                  />
                </Suspense>
              </Canvas>
            </SceneBoundary>
          ) : (
            <div className="flex h-full items-center justify-center px-6 pb-40 pt-24">
              <Image
                src={artwork.image}
                alt={artwork.title}
                width={artwork.width}
                height={artwork.height}
                priority
                className="max-h-[58svh] w-auto max-w-full object-contain"
              />
            </div>
          )}

          {webgl && !ready ? <Loader progress={progress} /> : null}
          <div className="pointer-events-none absolute left-1/2 top-[38%] z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/25" aria-hidden="true" />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] text-center">
            <p className="kicker">{artwork.category}</p>
            <h1 className="display mx-auto mt-2 max-w-[14ch] text-[clamp(2.15rem,4.6vw,3.7rem)]">{artwork.title}</h1>
            <p className="mt-3 text-[1.02rem] text-muted">
              {formatPrice(artwork.pricePence)} · {artwork.medium}
            </p>
            <Link
              href={href}
              className="btn-line pointer-events-auto mt-5"
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                event.preventDefault();
                open(artwork.slug);
              }}
            >
              Enter the collection →
            </Link>
            <p className={`kicker mt-4 ${hint ? "" : "invisible"}`}>Walk to explore</p>
            <div className="mx-auto mt-2 grid w-full max-w-md grid-cols-2 items-center text-sm">
              <button
                className="pointer-events-auto min-h-11 justify-self-start px-1 disabled:opacity-30"
                onClick={() => go(active - 1)}
                disabled={active === 0}
              >
                Previous
              </button>
              <button
                className="pointer-events-auto min-h-11 justify-self-end px-1 disabled:opacity-30"
                onClick={() => go(active + 1)}
                disabled={active === artworks.length - 1}
              >
                Next
              </button>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {artwork.title}. {artwork.medium}. {formatPrice(artwork.pricePence)}.
          </p>
          <nav className="sr-only" aria-label="Paintings in the gallery">
            <ol>
              {artworks.map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ol>
          </nav>

          {leaving ? (
            <motion.div
              className="absolute inset-0 z-30 bg-paper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.55, ease: "easeIn" }}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
