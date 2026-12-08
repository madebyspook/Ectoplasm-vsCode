import { mkdir, writeFile } from 'node:fs/promises';

const source = 'https://raw.githubusercontent.com/madebyspook/brand/refs/heads/main/src/index.mjs';
const destination = new URL('../.generated/brand.mjs', import.meta.url);

const response = await fetch(source, { signal: AbortSignal.timeout(15_000) });
if (!response.ok) throw new Error(`Brand fetch failed: HTTP ${response.status}`);

await mkdir(new URL('.', destination), { recursive: true });
await writeFile(destination, await response.text());

console.log('Fetched Made by Spook Brand tokens');