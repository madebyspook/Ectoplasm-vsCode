import { readFile } from "node:fs/promises";

export async function readTheme(url) {
  const source = await readFile(url, "utf8");
  return JSON.parse(source);
}

// Resolve the sample relative to this module.
const url = new URL("./example.json", import.meta.url);
const { name, enabled } = await readTheme(url);
console.log(`${name}: ${enabled ? "enabled" : "disabled"}`);
