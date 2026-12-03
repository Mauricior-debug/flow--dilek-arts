import type { MetadataRoute } from "next";
import { artworks } from "@/lib/artworks";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.dilekarts.com";
  const pages = ["", "/work", "/artist", "/commissions", "/info", "/contact", "/bag"].map((path) => ({
    url: `${base}${path || "/"}`,
  }));
  const works = artworks.map((artwork) => ({ url: `${base}/work/${artwork.slug}` }));
  return [...pages, ...works];
}
