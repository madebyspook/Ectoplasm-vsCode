// Filter the cards and format their labels.
export const cards = [
  { title: "Ectoplasm", tags: ["theme", "dark"], enabled: true },
  { title: "Glow", tags: ["effect"], enabled: false },
];

export function getLabels(items, prefix = "Preview") {
  return items
    .filter(({ enabled }) => enabled)
    .map(({ title, tags }) => {
      const slug = title.toLowerCase().replace(/\s+/g, "-");
      const category = tags?.[0] ?? "general";
      return `${prefix}: ${title} (${slug}, ${category})`;
    });
}

console.log(getLabels(cards).join("\n"));
