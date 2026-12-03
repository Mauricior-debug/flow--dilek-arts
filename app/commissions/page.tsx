import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";

export const metadata: Metadata = {
  title: "Commissions",
  description:
    "Commission an original painting with Dilek Yavuz. Share a room, a feeling, a size and a budget. The direction is agreed before the work begins.",
};

const steps = [
  {
    number: "01",
    title: "Tell us what you imagine",
    text: "Share your idea, a photo of your space, or simply a feeling. You do not need a finished brief.",
  },
  {
    number: "02",
    title: "Find the direction together",
    text: "Discuss the size, colours, medium and budget with Dilek. Agree the quotation and timeframe before the work begins.",
  },
  {
    number: "03",
    title: "Bring the idea to life",
    text: "Dilek paints your artwork. Finishing, framing and delivery are discussed as part of the commission.",
  },
];

export default function CommissionsPage() {
  return (
    <main className="pt-24 md:pt-32">
      <header className="mx-auto max-w-page px-5 md:px-8">
        <p className="kicker">Commissions</p>
        <h1 className="display mt-4 max-w-[14ch] text-[clamp(3.2rem,7vw,6.4rem)]">
          Your space. Your story. A piece of your own.
        </h1>
        <p className="measure mt-6 text-[1.125rem]">
          A favourite colour. A meaningful subject. A wall waiting for something special. The conversation can start
          with practical details, a feeling, or both.
        </p>
      </header>

      <ol className="mx-auto mt-16 max-w-page border-t border-line px-5 md:px-8">
        {steps.map((step) => (
          <li key={step.number} className="grid gap-4 border-b border-line py-8 md:grid-cols-[6rem_1fr] md:gap-10 md:py-12">
            <span className="display text-3xl text-clay">{step.number}</span>
            <div>
              <h2 className="display text-4xl md:text-5xl">{step.title}</h2>
              <p className="measure mt-4 text-[1.0625rem]">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mx-auto max-w-page px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display text-4xl md:text-5xl">Start with a few details.</h2>
            <p className="measure mt-5 text-[1.0625rem]">
              You do not need a finished brief. A room photo, preferred dimensions, colours you respond to, or a subject
              with personal meaning gives the studio somewhere useful to begin.
            </p>
          </div>
          <Suspense fallback={<p>Loading the form…</p>}>
            <EnquiryForm
              id="commission"
              showBudget
              showDate
              showPhoto
              defaultInterest="A commission"
            />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
