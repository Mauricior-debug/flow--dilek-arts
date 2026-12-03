"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { artworks } from "@/lib/artworks";
import {
  CAMERA_RADIUS,
  FOCUS_OFFSET,
  WALL_RADIUS,
  frameSize,
  indexToAngle,
  wallPosition,
} from "@/lib/gallery";

type SceneProps = {
  progressRef: React.MutableRefObject<number>;
  hoverRef: React.MutableRefObject<string | null>;
  draggedRef: React.MutableRefObject<boolean>;
  leavingRef: React.MutableRefObject<string | null>;
  compactRef: React.MutableRefObject<boolean>;
  reduce: boolean;
  onOpen: (slug: string) => void;
  onReady: () => void;
};

function makeShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);
  const gradient = context.createRadialGradient(128, 128, 24, 128, 140, 122);
  gradient.addColorStop(0, "rgba(37, 40, 32, 0.22)");
  gradient.addColorStop(0.55, "rgba(37, 40, 32, 0.08)");
  gradient.addColorStop(1, "rgba(37, 40, 32, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function GalleryScene({
  progressRef,
  hoverRef,
  draggedRef,
  leavingRef,
  compactRef,
  reduce,
  onOpen,
  onReady,
}: SceneProps) {
  const textures = useTexture(artworks.map((artwork) => artwork.image));
  const { camera, gl } = useThree();
  const groups = useRef<(THREE.Group | null)[]>([]);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const scales = useRef(artworks.map(() => 1));
  const dolly = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const scratch = useRef({
    cam: new THREE.Vector3(),
    look: new THREE.Vector3(),
    label: new THREE.Vector3(),
  });
  const frames = useMemo(() => artworks.map((artwork) => frameSize(artwork.width, artwork.height)), []);
  const shadow = useMemo(() => makeShadowTexture(), []);

  useEffect(() => {
    textures.forEach((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      texture.needsUpdate = true;
    });
    onReady();
    return () => {
      shadow.dispose();
      useTexture.clear(artworks.map((artwork) => artwork.image));
    };
  }, [onReady, shadow, textures]);

  useEffect(() => {
    const element = gl.domElement;
    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.current.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    };
    element.addEventListener("pointermove", move);
    return () => element.removeEventListener("pointermove", move);
  }, [gl]);

  useFrame((_, delta) => {
    const count = artworks.length;
    let progress = progressRef.current;
    const leaving = leavingRef.current;
    if (leaving) {
      const target = artworks.findIndex((artwork) => artwork.slug === leaving);
      if (target >= 0) progress += (target - progress) * Math.min(1, delta * 6);
      dolly.current = Math.min(1, dolly.current + delta * (reduce ? 8 : 1.35));
    } else {
      dolly.current = Math.max(0, dolly.current - delta * 2);
    }

    const focus = indexToAngle(progress, count);
    const camAngle = focus - (reduce ? 0 : FOCUS_OFFSET);
    const [lookX, , lookZ] = wallPosition(focus, WALL_RADIUS - 0.2);
    const [camX, , camZ] = wallPosition(camAngle, CAMERA_RADIUS);
    const sway = reduce ? 0 : pointer.current.x * 0.1;
    const bob = reduce ? 0 : pointer.current.y * -0.04;
    const { cam, look } = scratch.current;
    cam.set(camX + sway, 1.08 + bob, camZ);
    look.set(lookX, 1.22, lookZ);
    cam.lerp(look, dolly.current * 0.62);
    camera.position.copy(cam);
    camera.lookAt(look);

    artworks.forEach((artwork, index) => {
      const group = groups.current[index];
      if (!group) return;
      const angle = indexToAngle(index, count);
      const [x, , z] = wallPosition(angle, WALL_RADIUS - 0.16);
      const distance = Math.abs(index - progress);
      const hovered = hoverRef.current === artwork.slug;
      const emphasis = distance < 0.4 ? 1.035 : 1;
      const targetScale = hovered ? 1.06 : emphasis;
      const next = scales.current[index] + (targetScale - scales.current[index]) * Math.min(1, delta * (reduce ? 18 : 7));
      scales.current[index] = next;
      const lift = (next - 1) * 0.4;
      group.position.set(x, 1.92 + lift, z);
      group.rotation.set(0, angle, 0);
      group.scale.setScalar(next);
      const label = labels.current[index];
      if (label) {
        scratch.current.label.set(x, 1.92 + lift - frames[index].h / 2 - 0.12, z);
        scratch.current.label.project(camera);
        const tooLow = scratch.current.label.y < -0.28;
        const opacity = compactRef.current || tooLow || distance < 0.75 ? 0 : Math.max(0, 1 - distance * 0.55);
        label.style.opacity = String(opacity);
      }
    });
  });

  return (
    <>
      <color attach="background" args={["#f7f4ee"]} />
      <hemisphereLight args={["#ffffff", "#f3efe6", 0.35]} />
      <ambientLight intensity={0.82} />
      <directionalLight position={[3.2, 6.2, 2.4]} intensity={0.28} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[48, 64]} />
        <meshBasicMaterial color="#f7f4ee" />
      </mesh>
      <mesh position={[0, 2.2, 0]}>
        <cylinderGeometry args={[WALL_RADIUS, WALL_RADIUS, 8.4, 96, 1, true]} />
        <meshBasicMaterial color="#f7f4ee" side={THREE.BackSide} />
      </mesh>
      {artworks.map((artwork, index) => {
        const frame = frames[index];
        const texture = textures[index];
        return (
          <group key={artwork.slug} ref={(node) => { groups.current[index] = node; }}>
            <mesh position={[0, -frame.h * 0.04, -0.07]}>
              <planeGeometry args={[frame.w * 1.22, frame.h * 1.18]} />
              <meshBasicMaterial map={shadow} transparent depthWrite={false} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <boxGeometry args={[frame.w + 0.035, frame.h + 0.035, 0.04]} />
              <meshStandardMaterial color="#fbf9f4" roughness={0.92} />
            </mesh>
            <mesh
              position={[0, 0, 0.012]}
              onClick={(event) => {
                event.stopPropagation();
                if (draggedRef.current) return;
                onOpen(artwork.slug);
              }}
              onPointerOver={(event) => {
                event.stopPropagation();
                hoverRef.current = artwork.slug;
                gl.domElement.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                if (hoverRef.current === artwork.slug) hoverRef.current = null;
                gl.domElement.style.cursor = "grab";
              }}
            >
              <planeGeometry args={[frame.w, frame.h]} />
              <meshStandardMaterial map={texture} roughness={0.82} metalness={0} />
            </mesh>
            <Html
              position={[0, -frame.h / 2 - 0.16, 0.04]}
              center
              zIndexRange={[8, 0]}
              wrapperClass="gallery-label"
              style={{ pointerEvents: "none" }}
            >
              <div ref={(node) => { labels.current[index] = node; }} className="placard" aria-hidden="true">
                <strong>{artwork.title}</strong>
                <span>{artwork.medium}</span>
              </div>
            </Html>
          </group>
        );
      })}
    </>
  );
}
