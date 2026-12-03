"use client";

import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Artwork } from "@/lib/artworks";

function metres(artwork: Artwork) {
  const aspect = artwork.width / artwork.height;
  const realWidth = artwork.widthCm ? artwork.widthCm / 100 : 0.6 * aspect;
  const realHeight = artwork.heightCm ? artwork.heightCm / 100 : 0.6;
  const longest = Math.max(realWidth, realHeight, 0.25);
  const view = longest < 0.9 ? 0.9 / longest : 1;
  const width = realWidth * view;
  const height = realHeight * view;
  return { width, height, distance: Math.max(width, height) * 1.65 };
}

function Room({ artwork }: { artwork: Artwork }) {
  const texture = useTexture(artwork.image);
  texture.colorSpace = THREE.SRGBColorSpace;
  const { width, height, distance } = metres(artwork);
  const { camera } = useThree();

  useLayoutEffect(() => {
    camera.position.set(0, 1.42, distance);
    camera.lookAt(0, 1.42, 0);
  }, [camera, distance]);

  return (
    <>
      <color attach="background" args={["#f7f4ee"]} />
      <ambientLight intensity={1} />
      <mesh position={[0, 1.5, -0.6]}>
        <planeGeometry args={[8, 5]} />
        <meshBasicMaterial color="#f7f4ee" toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.8]}>
        <planeGeometry args={[8, 5]} />
        <meshBasicMaterial color="#e6dfd4" toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.42, -0.56]}>
        <boxGeometry args={[width + 0.025, height + 0.025, 0.018]} />
        <meshBasicMaterial color="#fbf9f4" />
      </mesh>
      <mesh position={[0, 1.42, -0.54]}>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <OrbitControls
        target={[0, 1.42, -0.5]}
        enablePan={false}
        minDistance={0.7}
        maxDistance={3.4}
        maxPolarAngle={Math.PI / 2.05}
      />
    </>
  );
}

export function ViewInRoom({ artwork, onClose }: { artwork: Artwork; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const note = artwork.widthCm
    ? `A plain wall for looking. Listed size: ${artwork.dimensions}.`
    : "This study has no listed size. The wall is for colour, not scale.";

  return (
    <div className="fixed inset-0 z-50 bg-ink/35 p-3 md:p-8" role="presentation">
      <div role="dialog" aria-modal="true" aria-labelledby="room-title" className="flex h-full flex-col bg-paper">
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p id="room-title" className="display text-3xl">
              View in room
            </p>
            <p className="text-sm text-muted">{artwork.title}</p>
          </div>
          <button ref={closeRef} className="min-h-11 px-2" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          <Canvas
            camera={{ position: [0, 1.42, 1.4], fov: 36, near: 0.05, far: 20 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.NoToneMapping;
              gl.setClearColor("#f7f4ee");
              gl.outputColorSpace = THREE.SRGBColorSpace;
            }}
          >
            <Suspense fallback={null}>
              <Room artwork={artwork} />
            </Suspense>
          </Canvas>
        </div>
        <p className="px-5 py-4 text-sm text-muted">{note}</p>
      </div>
    </div>
  );
}
