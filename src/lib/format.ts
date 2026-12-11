export function slugify(input: string): string {
  const slug = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
  return slug || "item";
}

export function formatDay(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const [year, month, day] = iso.slice(0, 10).split("-");
  if (!year || !month || !day) return null;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const index = Number(month) - 1;
  if (!months[index]) return iso.slice(0, 10);
  return `${Number(day)} ${months[index]} ${year}`;
}

export function formatWhen(iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function phoneDigits(value: string | null | undefined): string {
  return (value ?? "").replace(/[^\d]/g, "");
}

export function track(name: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", name, params ?? {});
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function richBlocks(
  text: string,
): (
  | { kind: "h2" | "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "image"; src: string; alt: string }
)[] {
  const blocks: (
    | { kind: "h2" | "p"; text: string }
    | { kind: "ul"; items: string[] }
    | { kind: "image"; src: string; alt: string }
  )[] = [];
  let paragraph: string[] = [];
  let items: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) blocks.push({ kind: "p", text: paragraph.join("\n") });
    paragraph = [];
  };
  const flushList = () => {
    if (items.length) blocks.push({ kind: "ul", items });
    items = [];
  };

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = /^#{1,3}\s+(.+)$/.exec(line);
    if (heading) {
      flushParagraph();
      flushList();
      blocks.push({ kind: "h2", text: heading[1].trim() });
      continue;
    }

    const item = /^[-*]\s+(.+)$/.exec(line);
    if (item) {
      flushParagraph();
      items.push(item[1].trim());
      continue;
    }

    const image = /^!\[([^\]]*)\]\((https:\/\/[^)\s]+)\)$/.exec(line);
    if (image) {
      flushParagraph();
      flushList();
      blocks.push({ kind: "image", alt: image[1].trim(), src: image[2] });
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return blocks;
}

export { MONTHS };
