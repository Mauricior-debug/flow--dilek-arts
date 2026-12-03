export type Category = "Portraits" | "Abstracts" | "Botanicals" | "Studio study";

export type Artwork = {
  slug: string;
  title: string;
  pricePence: number | null;
  category: Category;
  medium: string;
  dimensions: string;
  widthCm: number | null;
  heightCm: number | null;
  image: string;
  width: number;
  height: number;
  summary: string;
  studioStudy: boolean;
  sourceUrl: string;
};

export const artworks: Artwork[] = [
  {
    slug: "lily",
    title: "Lily",
    pricePence: 19900,
    category: "Botanicals",
    medium: "Oil on canvas",
    dimensions: "10 × 10 inches",
    widthCm: 25.4,
    heightCm: 25.4,
    image: "/art/lily.webp",
    width: 1600,
    height: 1577,
    summary: "Original oil painting, 10 × 10 inches. A compact botanical for a shelf or a wall.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/store/products/ChatGPT_Image_Oct_4__2026__03_35_25_AM.png",
  },
  {
    slug: "blue-figure",
    title: "Blue figure",
    pricePence: null,
    category: "Studio study",
    medium: "Studio study",
    dimensions: "Size on request",
    widthCm: null,
    heightCm: null,
    image: "/art/studio-study-2.webp",
    width: 640,
    height: 1069,
    summary: "A studio study in blue. Price and size are discussed directly with Dilek.",
    studioStudy: true,
    sourceUrl: "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/uploads/2_image.webp",
  },
  {
    slug: "yellow",
    title: "Yellow",
    pricePence: 19900,
    category: "Abstracts",
    medium: "Oil on canvas",
    dimensions: "10 × 10 inches",
    widthCm: 25.4,
    heightCm: 25.4,
    image: "/art/yellow.webp",
    width: 1600,
    height: 1593,
    summary: "Original oil painting, 10 × 10 inches. A compact study with a bold yellow focus.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/store/products/ChatGPT_Image_Oct_4__2026__03_33_41_AM.png",
  },
  {
    slug: "poppies-3",
    title: "Poppies 3",
    pricePence: 19900,
    category: "Botanicals",
    medium: "Acrylic on gallery canvas",
    dimensions: "10 × 10 inches",
    widthCm: 25.4,
    heightCm: 25.4,
    image: "/art/poppies-3.webp",
    width: 908,
    height: 887,
    summary: "Original acrylic painting, 10 × 10 inches. A square poppy study on gallery canvas.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/store/products/ChatGPT_Image_Oct_4__2026__03_14_06_AM.jpg",
  },
  {
    slug: "spark",
    title: "Spark",
    pricePence: 20000,
    category: "Abstracts",
    medium: "Acrylic",
    dimensions: "12 × 12 inches",
    widthCm: 30.5,
    heightCm: 30.5,
    image: "/art/spark.webp",
    width: 1024,
    height: 1024,
    summary: "Original acrylic painting, 12 × 12 inches. A vivid, compact accent for a collection.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/website-media/dcec65b3-ce21-43bc-a80e-0dec9239d5ff-ai-generated-1790553137568.png",
  },
  {
    slug: "open-heart",
    title: "Open heart",
    pricePence: null,
    category: "Studio study",
    medium: "Studio study",
    dimensions: "Size on request",
    widthCm: null,
    heightCm: null,
    image: "/art/studio-study-1.webp",
    width: 640,
    height: 673,
    summary: "A studio study of an open heart. Price and size are discussed directly with Dilek.",
    studioStudy: true,
    sourceUrl: "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/uploads/1_image.webp",
  },
  {
    slug: "marilyn-monroe-3",
    title: "Marilyn Monroe 3",
    pricePence: 19900,
    category: "Portraits",
    medium: "Oil on canvas",
    dimensions: "10 × 10 inches",
    widthCm: 25.4,
    heightCm: 25.4,
    image: "/art/marilyn-monroe-3.webp",
    width: 1600,
    height: 1585,
    summary:
      "Original oil painting of Marilyn Monroe, 10 × 10 inches. A compact portrait for a wall or a shelf.",
    studioStudy: false,
    sourceUrl: "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/store/products/image.png",
  },
  {
    slug: "passion",
    title: "Passion",
    pricePence: 99900,
    category: "Portraits",
    medium: "Acrylic",
    dimensions: "16 × 30 inches",
    widthCm: 40.6,
    heightCm: 76.2,
    image: "/art/passion.webp",
    width: 1024,
    height: 1024,
    summary:
      "Original acrylic painting, 16 × 30 inches. An elongated, one-of-one work centred on colour, energy and feeling.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/website-media/4b33f6b4-370d-43fd-ad21-e5e7237defb5-ai-generated-1790553218016.png",
  },
  {
    slug: "blue-sea",
    title: "Blue Sea",
    pricePence: 29900,
    category: "Abstracts",
    medium: "Acrylic on cotton",
    dimensions: "24 × 10 inches",
    widthCm: 61,
    heightCm: 25.4,
    image: "/art/blue-sea.webp",
    width: 1024,
    height: 1024,
    summary:
      "Acrylic on cotton, 24 × 10 inches. A long reading of the sea in blue, white and yellow. Signed 2023.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/website-media/e75249d7-4454-437f-808b-f920bb1cbd29-ai-generated-1790551192421.jpg",
  },
  {
    slug: "peonies-flower",
    title: "Peonies flower",
    pricePence: 29900,
    category: "Botanicals",
    medium: "Oil on canvas",
    dimensions: "20 × 29 cm",
    widthCm: 20,
    heightCm: 29,
    image: "/art/peonies-flower.webp",
    width: 1024,
    height: 1024,
    summary: "Original oil on canvas, 20 × 29 cm. A floral study of peonies.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/website-media/01fe730f-8555-48b0-bf72-5071aa3e299e-ai-generated-1792666545222.png",
  },
  {
    slug: "red-lip",
    title: "Red lip",
    pricePence: null,
    category: "Studio study",
    medium: "Studio study",
    dimensions: "Size on request",
    widthCm: null,
    heightCm: null,
    image: "/art/studio-study-4.webp",
    width: 640,
    height: 635,
    summary: "A studio portrait study. Price and size are discussed directly with Dilek.",
    studioStudy: true,
    sourceUrl: "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/uploads/4_image.webp",
  },
  {
    slug: "sunflowers-oil",
    title: "Sunflowers oil",
    pricePence: 19900,
    category: "Botanicals",
    medium: "Oil on canvas",
    dimensions: "10 × 10 inches",
    widthCm: 25.4,
    heightCm: 25.4,
    image: "/art/sunflowers-oil.webp",
    width: 1024,
    height: 1024,
    summary: "Original oil on canvas, 10 × 10 inches. A sunflower painting in a compact square.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/website-media/2b59d220-f5ca-4f81-8e32-32b40704d9df-ai-generated-1792667198799.png",
  },
  {
    slug: "fig",
    title: "Fig",
    pricePence: 29900,
    category: "Botanicals",
    medium: "Oil on cotton canvas",
    dimensions: "31 × 31 cm",
    widthCm: 31,
    heightCm: 31,
    image: "/art/fig.webp",
    width: 1024,
    height: 1024,
    summary: "Original oil on cotton canvas, 31 × 31 cm. A still life in warm earthy tones.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/website-media/a11ad372-f061-43de-8024-b8e54f0d3f4c-ai-generated-1792667192198.png",
  },
  {
    slug: "water-lilys",
    title: "Water lily’s",
    pricePence: 119900,
    category: "Botanicals",
    medium: "Acrylic on canvas",
    dimensions: "30 × 30 inches",
    widthCm: 76.2,
    heightCm: 76.2,
    image: "/art/water-lily.webp",
    width: 1149,
    height: 1368,
    summary: "Original acrylic on canvas, 30 × 30 inches. A square botanical of water lilies.",
    studioStudy: false,
    sourceUrl:
      "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/store/products/753699dd-ae01-4ad0-ac13-04d88c036e3a.png",
  },
  {
    slug: "rose-study",
    title: "Rose study",
    pricePence: null,
    category: "Studio study",
    medium: "Studio study",
    dimensions: "Size on request",
    widthCm: null,
    heightCm: null,
    image: "/art/studio-study-3.webp",
    width: 543,
    height: 1080,
    summary: "A tall studio study in rose, gold and white. Price and size are discussed with Dilek.",
    studioStudy: true,
    sourceUrl: "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/uploads/3_image.webp",
  },
  {
    slug: "evening-lilies",
    title: "Evening lilies",
    pricePence: null,
    category: "Studio study",
    medium: "Studio study",
    dimensions: "Size on request",
    widthCm: null,
    heightCm: null,
    image: "/art/studio-study-6.webp",
    width: 640,
    height: 762,
    summary: "A studio study of lilies on dark water. Price and size are discussed with Dilek.",
    studioStudy: true,
    sourceUrl: "https://abseilingsurvey.s3.us-east-1.amazonaws.com/dilekcrm/uploads/6_image.webp",
  },
];

export const OPENING_SLUG = "marilyn-monroe-3";

export function getArtwork(slug: string): Artwork | undefined {
  return artworks.find((artwork) => artwork.slug === slug);
}

export function artworkIndex(slug: string): number {
  const index = artworks.findIndex((artwork) => artwork.slug === slug);
  return index < 0 ? 0 : index;
}

export function getAdjacent(slug: string): { previous: Artwork; next: Artwork } {
  const index = artworkIndex(slug);
  const previous = artworks[(index - 1 + artworks.length) % artworks.length];
  const next = artworks[(index + 1) % artworks.length];
  return { previous, next };
}
