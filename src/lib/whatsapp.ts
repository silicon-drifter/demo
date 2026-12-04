import { company, type Product } from "@/data/catalog";

function link(text: string): string {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function rateListLink(): string {
  return link(
    `Hello ${company.name}, please send me your latest PDF rate list and article catalog.`,
  );
}

export function enquiryLink(p: Product): string {
  return link(
    [
      `Hello ${company.name}, I want the bulk rate for this article:`,
      `ART #${p.code} - ${p.name}`,
      `MOQ: ${p.moq}`,
      `Please share rate, size run availability and dispatch time.`,
    ].join("\n"),
  );
}

export function bulkLink(
  items: Product[],
  firm: string,
  city: string,
  note: string,
): string {
  const lines = items.map(
    (p, i) => `${i + 1}. ART #${p.code} - ${p.name} (MOQ ${p.moq}, size run ${p.sizeRun})`,
  );
  const parts = [
    `Hello ${company.name}, bulk inquiry:`,
    ``,
    `Firm: ${firm}`,
    `City: ${city}`,
    ``,
    `Articles (${items.length}):`,
    ...lines,
  ];
  if (note.trim()) parts.push(``, `Note: ${note.trim()}`);
  parts.push(``, `Please share rates, availability and dispatch time.`);
  return link(parts.join("\n"));
}

export function callbackLink(
  name: string,
  phone: string,
  city: string,
  need: string,
): string {
  return link(
    [
      `Hello ${company.name}, please call me back.`,
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `City: ${city}`,
      `Looking for: ${need}`,
    ].join("\n"),
  );
}
