"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import gsap from "gsap";
import * as THREE from "three";
import { artworks } from "@/lib/artworks";
import {
  CAMERA_RADIUS,
  COVE,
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
  strafeRef: React.MutableRefObject<number>;
  reduce: boolean;
  onOpen: (slug: string) => void;
  onReady: () => void;
};

const PAINT_Y = 3.15;

function makeShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);
  const gradient = context.createRadialGradient(128, 118, 18, 128, 128, 120);
  gradient.addColorStop(0, "rgba(37, 40, 32, 0.2)");
  gradient.addColorStop(0.55, "rgba(37, 40, 32, 0.07)");
  gradient.addColorStop(1, "rgba(37, 40, 32, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeCyclorama() {
  const points: THREE.Vector2[] = [];
  const inner = WALL_RADIUS - COVE;
  points.push(new THREE.Vector2(0.4, 0));
  points.push(new THREE.Vector2(inner, 0));
  const steps = 20;
  for (let i = 1; i <= steps; i += 1) {
    const angle = (i / steps) * (Math.PI / 2);
    points.push(new THREE.Vector2(inner + Math.sin(angle) * COVE, COVE - Math.cos(angle) * COVE));
  }
  points.push(new THREE.Vector2(WALL_RADIUS, 12));
  const geometry = new THREE.LatheGeometry(points, 140);
  const index = geometry.index;
  if (index) {
    for (let i = 0; i < index.count; i += 3) {
      const a = index.getX(i);
      index.setX(i, index.getX(i + 2));
      index.setX(i + 2, a);
    }
  }
  geometry.computeVertexNormals();
  const shade = new Float32Array(geometry.attributes.position.count * 3);
  const position = geometry.attributes.position;
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i);
    const lift = THREE.MathUtils.smoothstep(y, 0.2, COVE);
    const value = THREE.MathUtils.lerp(0.93, 1, lift);
    shade[i * 3] = value;
    shade[i * 3 + 1] = value * 0.988;
    shade[i * 3 + 2] = value * 0.965;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(shade, 3));
  return geometry;
}

export function GalleryScene({
  progressRef,
  hoverRef,
  draggedRef,
  leavingRef,
  compactRef,
  strafeRef,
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
  const pushing = useRef(false);
  const pointer = useRef({ x: 0, y: 0 });
  const scratch = useRef({
    cam: new THREE.Vector3(),
    look: new THREE.Vector3(),
    label: new THREE.Vector3(),
    ahead: new THREE.Vector3(),
    radial: new THREE.Vector3(),
  });
  const frames = useMemo(() => artworks.map((artwork) => frameSize(artwork.width, artwork.height)), []);
  const shadow = useMemo(() => makeShadowTexture(), []);
  const room = useMemo(() => makeCyclorama(), []);
  const rails = useMemo(() => {
    const cameras: THREE.Vector3[] = [];
    const looks: THREE.Vector3[] = [];
    const samples = 28;
    for (let i = 0; i < samples; i += 1) {
      const index = (i / (samples - 1)) * (artworks.length - 1);
      const focus = indexToAngle(index, artworks.length);
      const [cx, , cz] = wallPosition(focus - FOCUS_OFFSET, CAMERA_RADIUS);
      const [lx, , lz] = wallPosition(focus, WALL_RADIUS - 0.8);
      cameras.push(new THREE.Vector3(cx, 1.5, cz));
      looks.push(new THREE.Vector3(lx, 0.28, lz));
    }
    return {
      camera: new THREE.CatmullRomCurve3(cameras),
      look: new THREE.CatmullRomCurve3(looks),
    };
  }, []);

  useEffect(() => {
    textures.forEach((texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      texture.needsUpdate = true;
    });
    onReady();
    return () => {
      shadow.dispose();
      room.dispose();
      gsap.killTweensOf(dolly);
      useTexture.clear(artworks.map((artwork) => artwork.image));
    };
  }, [onReady, room, shadow, textures]);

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
    if (leavingRef.current) {
      const target = artworks.findIndex((artwork) => artwork.slug === leavingRef.current);
      if (target >= 0) progress += (target - progress) * Math.min(1, delta * 6);
      if (!pushing.current) {
        pushing.current = true;
        gsap.to(dolly, {
          current: 1,
          duration: reduce ? 0.01 : 0.7,
          ease: "power3.in",
        });
      }
    }

    const t = THREE.MathUtils.clamp(progress / Math.max(1, count - 1), 0, 1);
    const { cam, look, ahead, radial } = scratch.current;
    rails.camera.getPoint(t, cam);
    rails.look.getPoint(t, look);
    radial.set(cam.x, 0, cam.z);
    if (radial.lengthSq() > 0.0001) radial.normalize();
    cam.addScaledVector(radial, -strafeRef.current * 1.35);
    ahead.copy(look).sub(cam);
    const flat = Math.hypot(ahead.x, ahead.z) || 1;
    const heading = Math.atan2(ahead.x, ahead.z);
    const yaw = reduce ? 0 : pointer.current.x * (compactRef.current ? 0.22 : 0.62);
    const pitch = reduce ? 0 : pointer.current.y * (compactRef.current ? 0.12 : 0.42);
    ahead.set(Math.sin(heading + yaw) * flat, ahead.y - pitch * 1.8, Math.cos(heading + yaw) * flat);
    look.copy(cam).add(ahead);
    if (compactRef.current) cam.lerp(look, 0.08);
    cam.lerp(look, dolly.current * 0.58);
    camera.position.copy(cam);
    camera.lookAt(look);

    artworks.forEach((artwork, index) => {
      const group = groups.current[index];
      if (!group) return;
      const angle = indexToAngle(index, count);
      const [x, , z] = wallPosition(angle, WALL_RADIUS - 0.1);
      const distance = Math.abs(index - progress);
      const hovered = hoverRef.current === artwork.slug;
      const targetScale = hovered ? 1.055 : distance < 0.35 ? 1.03 : 1;
      const next = scales.current[index] + (targetScale - scales.current[index]) * Math.min(1, delta * (reduce ? 18 : 7));
      scales.current[index] = next;
      group.position.set(x, PAINT_Y + (next - 1) * 0.35, z);
      group.rotation.set(0, angle, 0);
      group.scale.setScalar(next);
      const label = labels.current[index];
      if (label) {
        scratch.current.label.set(x, PAINT_Y - frames[index].h / 2 - 0.22, z);
        scratch.current.label.project(camera);
        const hidden = compactRef.current || scratch.current.label.y < -0.15 || distance < 0.55 || distance > 2.6;
        const opacity = hidden ? 0 : Math.max(0, 1 - Math.max(0, distance - 0.8) * 0.28);
        label.style.opacity = String(opacity);
      }
    });
  });

  return (
    <>
      <color attach="background" args={["#f7f4ee"]} />
      <mesh geometry={room}>
        <meshBasicMaterial vertexColors side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      {artworks.map((artwork, index) => {
        const frame = frames[index];
        const texture = textures[index];
        return (
          <group key={artwork.slug} ref={(node) => { groups.current[index] = node; }}>
            <mesh position={[0, -frame.h * 0.03, -0.08]}>
              <planeGeometry args={[frame.w * 1.2, frame.h * 1.16]} />
              <meshBasicMaterial map={shadow} transparent depthWrite={false} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <boxGeometry args={[frame.w + 0.03, frame.h + 0.03, 0.035]} />
              <meshBasicMaterial color="#fbf9f4" toneMapped={false} />
            </mesh>
            <mesh
              position={[0, 0, 0.01]}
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
              <meshBasicMaterial map={texture} toneMapped={false} />
            </mesh>
            <Html
              position={[0, -frame.h / 2 - 0.14, 0.03]}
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
