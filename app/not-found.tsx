import Link from "next/link";

export default function NotFound() {
  return (
    <main className="px-5 pb-24 pt-36 md:px-8">
      <p className="kicker">Dilek Arts</p>
      <h1 className="display mt-4 max-w-[12ch] text-6xl md:text-8xl">That page is not in the studio.</h1>
      <Link href="/" className="btn mt-10">
        Back to the gallery
      </Link>
    </main>
  );
}
