/** Curved-wall geometry shared by the scene and the tests. */

export const ARC = 2.45;
export const WALL_RADIUS = 16;
export const CAMERA_RADIUS = 9.1;
export const FOCUS_OFFSET = 0.78;
export const COVE = 2.55;

export function indexToAngle(index: number, count: number): number {
  if (count <= 1) return 0;
  const clamped = Math.min(Math.max(index, 0), count - 1);
  return -ARC / 2 + (clamped / (count - 1)) * ARC;
}

/** Point on the gallery cylinder. Angle 0 sits on −Z, facing the origin. */
export function wallPosition(angle: number, radius: number): [number, number, number] {
  const theta = angle + Math.PI;
  return [Math.sin(theta) * radius, 0, Math.cos(theta) * radius];
}

export function frameSize(pixelWidth: number, pixelHeight: number): { w: number; h: number } {
  const aspect = pixelWidth / Math.max(1, pixelHeight);
  let height = 1.22;
  let width = height * aspect;
  const maxWidth = 1.12;
  const maxHeight = 1.48;
  if (width > maxWidth) {
    width = maxWidth;
    height = width / aspect;
  }
  if (height > maxHeight) {
    height = maxHeight;
    width = height * aspect;
  }
  return { w: width, h: height };
}
