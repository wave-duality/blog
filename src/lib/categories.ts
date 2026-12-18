export const categoryLabels = {
  technical: "Technical",
  nonfiction: "Nonfiction",
  fiction: "Fiction",
} as const;

export type PostCategory = keyof typeof categoryLabels;

export function resolveCategory(value: unknown, paper: boolean): PostCategory {
  if (value === "technical" || value === "nonfiction" || value === "fiction") return value;
  if (value === "non-technical") return "nonfiction";
  return paper ? "technical" : "nonfiction";
}
