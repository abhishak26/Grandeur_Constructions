/** Facts supplied for Grandeur Constructions. Do not add unverified claims here. */
export const COMPANY = {
  name: "Grandeur Constructions",
  tagline: "Building Trust. Creating Legacies.",
  phone: "+91 98408 22267",
  address:
    "AB 103 & 105, 3rd Floor, 4th Avenue, Shanthi Colony, Anna Nagar, Chennai - 600040.",
  locality: "Chennai",
  region: "Tamil Nadu",
  postalCode: "600040",
  street: "AB 103 & 105, 3rd Floor, 4th Avenue, Shanthi Colony, Anna Nagar",
  years: 10,
} as const;

export const PUBLIC_SERVICE_SLUGS = new Set([
  "residential-construction",
  "commercial-construction",
  "interior-design",
  "turnkey-construction",
  "renovation",
]);

export const PROJECT_CATEGORIES = [
  ["residential", "Residential"],
  ["commercial", "Commercial"],
  ["architectural", "Architectural design"],
  ["interior", "Interior"],
  ["renovation", "Renovation"],
  ["civil", "Civil"],
  ["other", "Other"],
] as const;

export const PROJECT_STATUSES = [
  ["completed", "Completed"],
  ["ongoing", "Ongoing"],
  ["design", "Design / concept"],
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number][0];
export type ProjectStatus = (typeof PROJECT_STATUSES)[number][0];

export function categoryLabel(value: string): string {
  return PROJECT_CATEGORIES.find((item) => item[0] === value)?.[1] ?? value;
}

export function statusLabel(value: string): string {
  return PROJECT_STATUSES.find((item) => item[0] === value)?.[1] ?? value;
}

export function enquiryStatusLabel(value: string): string {
  const map: Record<string, string> = {
    new: "New",
    contacted: "Contacted",
    in_progress: "In progress",
    completed: "Completed",
    archived: "Archived",
  };
  return map[value] ?? value;
}
