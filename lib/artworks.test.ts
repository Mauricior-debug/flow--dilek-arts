import { describe, expect, it } from "vitest";
import { OPENING_SLUG, artworks, artworkIndex, getAdjacent, getArtwork } from "./artworks";
import { formatPrice } from "./format";

describe("catalogue", () => {
  it("has unique slugs and the opening painting", () => {
    const slugs = artworks.map((artwork) => artwork.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(getArtwork(OPENING_SLUG)?.title).toBe("Marilyn Monroe 3");
    expect(artworkIndex(OPENING_SLUG)).toBeGreaterThan(0);
  });

  it("keeps published prices and leaves studio studies unpriced", () => {
    expect(getArtwork("marilyn-monroe-3")?.pricePence).toBe(19900);
    expect(getArtwork("passion")?.pricePence).toBe(99900);
    expect(getArtwork("water-lilys")?.pricePence).toBe(119900);
    expect(getArtwork("blue-sea")?.pricePence).toBe(29900);
    expect(formatPrice(19900)).toBe("£199");
    expect(formatPrice(119900)).toBe("£1,199");
    expect(formatPrice(null)).toBe("Enquire");
    for (const artwork of artworks.filter((item) => item.studioStudy)) {
      expect(artwork.pricePence).toBeNull();
      expect(artwork.category).toBe("Studio study");
    }
  });

  it("points every painting at its source image", () => {
    for (const artwork of artworks) {
      expect(artwork.sourceUrl.startsWith("https://abseilingsurvey.s3.us-east-1.amazonaws.com/")).toBe(true);
      expect(artwork.image.startsWith("/art/")).toBe(true);
      expect(artwork.width).toBeGreaterThan(0);
      expect(artwork.summary.length).toBeGreaterThan(20);
    }
  });

  it("wraps neighbours around the wall", () => {
    const first = artworks[0];
    const last = artworks[artworks.length - 1];
    expect(getAdjacent(first.slug).previous.slug).toBe(last.slug);
    expect(getAdjacent(last.slug).next.slug).toBe(first.slug);
  });
});
