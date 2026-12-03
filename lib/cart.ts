export type CartLine = {
  slug: string;
  title: string;
  pricePence: number;
  image: string;
  quantity: number;
  summary: string;
};

export function addLine(
  lines: CartLine[],
  line: Omit<CartLine, "quantity"> & { quantity?: number },
): CartLine[] {
  const existing = lines.find((item) => item.slug === line.slug);
  if (existing) {
    return lines.map((item) =>
      item.slug === line.slug ? { ...item, summary: line.summary, quantity: 1 } : item,
    );
  }
  return [...lines, { ...line, quantity: 1 }];
}

export function removeLine(lines: CartLine[], slug: string): CartLine[] {
  return lines.filter((item) => item.slug !== slug);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((total, item) => total + item.quantity, 0);
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((total, item) => total + item.pricePence * item.quantity, 0);
}
