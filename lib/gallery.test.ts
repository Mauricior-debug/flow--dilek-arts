import { describe, expect, it } from "vitest";
import { ARC, frameSize, indexToAngle, wallPosition } from "./gallery";
import { buildEnquiry, validateEnquiry } from "./enquiry";

describe("gallery geometry", () => {
  it("centres the middle painting on the near wall", () => {
    expect(indexToAngle(0, 16)).toBeCloseTo(-ARC / 2);
    expect(indexToAngle(15, 16)).toBeCloseTo(ARC / 2);
    expect(indexToAngle(7.5, 16)).toBeCloseTo(0);
    const [x, , z] = wallPosition(0, 10);
    expect(x).toBeCloseTo(0);
    expect(z).toBeCloseTo(-10);
  });

  it("keeps tall and wide paintings inside the wall spacing", () => {
    const tall = frameSize(543, 1080);
    const wide = frameSize(1600, 900);
    expect(tall.h).toBeLessThanOrEqual(1.42);
    expect(tall.w).toBeLessThan(tall.h);
    expect(wide.w).toBeLessThanOrEqual(1.05);
    expect(wide.h).toBeLessThan(wide.w);
  });
});

describe("enquiry", () => {
  it("asks for a name, a real email and a note", () => {
    expect(validateEnquiry({ name: "", email: "nope", message: "hi" })).toEqual({
      name: "Add your name.",
      email: "Add a valid email so Dilek can reply.",
      message: "Tell Dilek a little more about the piece or the room.",
    });
    expect(validateEnquiry({ name: "Ada", email: "ada@studio.co.uk", message: "A blue painting for the hall." })).toEqual(
      {},
    );
  });

  it("builds a note without claiming it was sent", () => {
    const note = buildEnquiry({
      name: "Ada",
      email: "ada@studio.co.uk",
      interest: "Commission",
      budget: "around £800",
      date: "June",
      photoName: "hall.jpg",
      works: ["Blue Sea"],
      message: "Something calm for a narrow hall.",
    });
    expect(note).toContain("Name: Ada");
    expect(note).toContain("Works: Blue Sea");
    expect(note).toContain("Room photo to attach: hall.jpg");
    expect(note).toContain("Something calm for a narrow hall.");
    expect(note.toLowerCase()).not.toContain("sent");
  });
});
