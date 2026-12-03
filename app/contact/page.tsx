import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ask Dilek Yavuz about an available original, a commission, an exhibition or a collaboration. The studio is in London and works with buyers across the UK.",
};

const details = [
  { label: "Email", value: "Use the enquiry form. Your note is prepared here for you to send." },
  { label: "Telephone", value: "By arrangement. A call can be arranged after your initial enquiry." },
  { label: "Enquiries", value: "Available originals, private commissions, exhibitions and art fairs." },
  { label: "Coverage", value: "Private buyers and interiors across the United Kingdom." },
];

export default function ContactPage() {
  return (
    <main className="pt-24 md:pt-32">
      <header className="mx-auto max-w-page px-5 md:px-8">
        <p className="kicker">Independent artist · London</p>
        <h1 className="display mt-4 max-w-[16ch] text-[clamp(3.1rem,6.5vw,6rem)]">
          Let’s talk about the piece you have in mind.
        </h1>
      </header>
      <section className="mx-auto grid max-w-page gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <ul className="border-t border-line">
            {details.map((item) => (
              <li key={item.label} className="border-b border-line py-5">
                <p className="kicker">{item.label}</p>
                <p className="mt-2 max-w-[36ch]">{item.value}</p>
              </li>
            ))}
          </ul>
        </div>
        <Suspense fallback={<p>Loading the form…</p>}>
          <EnquiryForm id="contact" showInterest />
        </Suspense>
      </section>
    </main>
  );
}
