import { describe, expect, it } from "vitest";
import { addLine, cartCount, cartTotal, removeLine } from "./cart";

const lily = {
  slug: "lily",
  title: "Lily",
  pricePence: 19900,
  image: "/art/lily.webp",
  summary: "Original · Canvas · 10 × 10 inches",
};

describe("cart", () => {
  it("adds an original once and keeps quantity at one", () => {
    const once = addLine([], lily);
    const twice = addLine(once, { ...lily, summary: "Original · Canvas · updated" });
    expect(twice).toHaveLength(1);
    expect(twice[0].quantity).toBe(1);
    expect(twice[0].summary).toContain("updated");
    expect(cartCount(twice)).toBe(1);
    expect(cartTotal(twice)).toBe(19900);
  });

  it("totals mixed lines and removes one", () => {
    const lines = addLine(
      addLine([], lily),
      {
        slug: "fig",
        title: "Fig",
        pricePence: 29900,
        image: "/art/fig.webp",
        summary: "Original",
      },
    );
    expect(cartTotal(lines)).toBe(49800);
    expect(cartCount(removeLine(lines, "lily"))).toBe(1);
    expect(removeLine(lines, "fig").map((line) => line.slug)).toEqual(["lily"]);
  });
});
