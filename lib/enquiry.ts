export type EnquiryInput = {
  name: string;
  email: string;
  message: string;
  interest?: string;
  budget?: string;
  date?: string;
  photoName?: string;
  works?: string[];
};

export function validateEnquiry(input: Pick<EnquiryInput, "name" | "email" | "message">): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) errors.name = "Add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = "Add a valid email so Dilek can reply.";
  }
  if (input.message.trim().length < 8) errors.message = "Tell Dilek a little more about the piece or the room.";
  return errors;
}

export function buildEnquiry(input: EnquiryInput): string {
  const lines = [`Name: ${input.name.trim()}`, `Email: ${input.email.trim()}`];
  if (input.interest?.trim()) lines.push(`About: ${input.interest.trim()}`);
  if (input.works && input.works.length > 0) lines.push(`Works: ${input.works.join("; ")}`);
  if (input.budget?.trim()) lines.push(`Budget: ${input.budget.trim()}`);
  if (input.date?.trim()) lines.push(`Date in mind: ${input.date.trim()}`);
  if (input.photoName?.trim()) lines.push(`Room photo to attach: ${input.photoName.trim()}`);
  lines.push("", input.message.trim());
  return lines.join("\n");
}
