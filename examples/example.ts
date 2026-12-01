type ThemeMode = "dark" | "light";

interface ThemeCard {
  readonly id: number;
  title: string;
  mode: ThemeMode;
  tags?: string[];
}

const cards = [
  { id: 1, title: "Ectoplasm", mode: "dark", tags: ["theme"] },
] satisfies ThemeCard[];

// Keep the caller's card type when finding a match.
export function findCard<T extends ThemeCard>(
  items: readonly T[],
  id: number,
): T | undefined {
  return items.find((item) => item.id === id);
}

const card = findCard(cards, 1);
console.log(card?.title ?? "Untitled");
