"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { buildEnquiry, validateEnquiry } from "@/lib/enquiry";

type EnquiryFormProps = {
  id: string;
  showBudget?: boolean;
  showDate?: boolean;
  showPhoto?: boolean;
  showInterest?: boolean;
  works?: string[];
  defaultInterest?: string;
};

export function EnquiryForm({
  id,
  showBudget = false,
  showDate = false,
  showPhoto = false,
  showInterest = false,
  works = [],
  defaultInterest = "",
}: EnquiryFormProps) {
  const params = useSearchParams();
  const requested = params.get("work");
  const optionNote = params.get("note");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(defaultInterest);
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [message, setMessage] = useState(
    [requested ? `I would like to ask about ${requested}.` : "", optionNote ? `Options: ${optionNote}.` : ""]
      .filter(Boolean)
      .join(" "),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const listedWorks = useMemo(() => {
    const titles = [...works];
    if (requested && !titles.includes(requested)) titles.unshift(requested);
    return titles;
  }, [requested, works]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validateEnquiry({ name, email, message });
    setErrors(nextErrors);
    setCopied(false);
    setCopyError(false);
    if (Object.keys(nextErrors).length > 0) {
      setNote(null);
      return;
    }
    const text = buildEnquiry({
      name,
      email,
      message,
      interest,
      budget,
      date,
      photoName,
      works: listedWorks,
    });
    setNote(text);
    try {
      const key = "dilek-arts-enquiries";
      const previous = JSON.parse(window.localStorage.getItem(key) || "[]") as unknown[];
      previous.push({ text, at: new Date().toISOString() });
      window.localStorage.setItem(key, JSON.stringify(previous));
    } catch {
      /* the note is still on the page to copy */
    }
  }

  async function copy() {
    if (!note) return;
    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  if (note) {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <h2 className="display text-4xl md:text-5xl">Your enquiry is ready to copy.</h2>
        <p className="measure mt-5 text-[1.0625rem]">
          It has not been sent. Copy the note and include it when you write to Dilek. If you chose a room photo, attach
          that file to the message yourself.
        </p>
        <textarea className="field mt-6 min-h-48 resize-y" readOnly value={note} aria-label="Enquiry note" />
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button className="btn" type="button" onClick={copy}>
            Copy enquiry
          </button>
          {copied ? <p>Copied.</p> : null}
          {copyError ? <p>Select the note above and copy it from there.</p> : null}
        </div>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <label className="kicker" htmlFor={`${id}-name`}>
          Name
        </label>
        <input
          id={`${id}-name`}
          className="field"
          autoComplete="name"
          value={name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${id}-name-error` : undefined}
          onChange={(event) => setName(event.target.value)}
        />
        {errors.name ? (
          <p id={`${id}-name-error`} className="mt-2 text-sm text-clay">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div>
        <label className="kicker" htmlFor={`${id}-email`}>
          Email
        </label>
        <input
          id={`${id}-email`}
          className="field"
          type="email"
          autoComplete="email"
          value={email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        {errors.email ? (
          <p id={`${id}-email-error`} className="mt-2 text-sm text-clay">
            {errors.email}
          </p>
        ) : null}
      </div>
      {showInterest ? (
        <div>
          <label className="kicker" htmlFor={`${id}-interest`}>
            This is about
          </label>
          <select id={`${id}-interest`} className="field" value={interest} onChange={(event) => setInterest(event.target.value)}>
            <option value="">Choose one</option>
            <option>An available original</option>
            <option>A commission</option>
            <option>An exhibition or collaboration</option>
            <option>Something else</option>
          </select>
        </div>
      ) : null}
      {showBudget ? (
        <div>
          <label className="kicker" htmlFor={`${id}-budget`}>
            Approximate budget
          </label>
          <input id={`${id}-budget`} className="field" value={budget} onChange={(event) => setBudget(event.target.value)} />
        </div>
      ) : null}
      {showDate ? (
        <div>
          <label className="kicker" htmlFor={`${id}-date`}>
            Date in mind
          </label>
          <input id={`${id}-date`} className="field" value={date} onChange={(event) => setDate(event.target.value)} />
        </div>
      ) : null}
      {showPhoto ? (
        <div>
          <label className="kicker" htmlFor={`${id}-photo`}>
            Room photo, optional
          </label>
          <input
            id={`${id}-photo`}
            className="mt-3 block w-full text-base"
            type="file"
            accept="image/*"
            onChange={(event) => setPhotoName(event.target.files?.[0]?.name ?? "")}
          />
          <p className="mt-2 text-sm text-muted">The photo stays on your device. Attach it when you send the note.</p>
        </div>
      ) : null}
      <div>
        <label className="kicker" htmlFor={`${id}-message`}>
          The idea
        </label>
        <textarea
          id={`${id}-message`}
          className="field min-h-36 resize-y"
          value={message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          onChange={(event) => setMessage(event.target.value)}
        />
        {errors.message ? (
          <p id={`${id}-message-error`} className="mt-2 text-sm text-clay">
            {errors.message}
          </p>
        ) : null}
      </div>
      {listedWorks.length > 0 ? (
        <p className="text-sm text-muted">Included with the note: {listedWorks.join(", ")}.</p>
      ) : null}
      <button className="btn w-full sm:w-auto" type="submit">
        Prepare enquiry
      </button>
    </form>
  );
}
