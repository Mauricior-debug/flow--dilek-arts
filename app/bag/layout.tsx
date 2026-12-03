import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bag",
  description: "Review paintings from Dilek Arts and prepare an enquiry. Nothing is reserved until the studio confirms it.",
};

export default function BagLayout({ children }: { children: React.ReactNode }) {
  return children;
}
