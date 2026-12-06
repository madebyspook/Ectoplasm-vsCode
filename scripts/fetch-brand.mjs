import { mkdir, rename, rm, writeFile } from 'node:fs/promises';

/** The standalone JavaScript tokens published on Brand's main branch. */
const source = 'https://raw.githubusercontent.com/madebyspook/brand/refs/heads/main/src/index.mjs';
const destination = new URL('../.generated/brand.mjs', import.meta.url);
const temporary = new URL(`brand-${process.pid}.tmp`, destination);

try {
  const response = await fetch(source, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const tokens = await response.text();
  await mkdir(new URL('.', destination), { recursive: true });
  await writeFile(temporary, tokens);
  await rename(temporary, destination);
  console.log('Fetched Made by Spook Brand tokens');
} catch (error) {
  throw new Error(`Could not fetch Made by Spook Brand tokens from ${source}`, { cause: error });
} finally {
  await rm(temporary, { force: true });
}
