import { mkdir, readFile, realpath, symlink, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const extension = path.join(root, '.dev-extension');
const extensionsDir = path.join(homedir(), '.vscode', 'extensions');
const link = path.join(extensionsDir, 'madebyspook.ectoplasm-dev');

async function ensureLink(target, destination) {
  try {
    await symlink(target, destination, 'dir');
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    if (await realpath(destination) !== await realpath(target)) {
      throw new Error(`Refusing to replace existing path: ${destination}`);
    }
  }
}

await mkdir(extension, { recursive: true });

await writeFile(path.join(extension, 'package.json'), JSON.stringify({
  name: 'ectoplasm-dev',
  displayName: 'Ectoplasm Dev',
  publisher: manifest.publisher,
  version: manifest.version,
  engines: { vscode: manifest.engines.vscode },
  categories: ['Themes'],
  contributes: {
    grammars: manifest.contributes.grammars,
    themes: [{
      label: 'Ectoplasm Dev',
      uiTheme: 'vs-dark',
      path: './themes/Ectoplasm-color-theme.json',
      // Internal VS Code live theme preview.
      _watch: true,
    }],
  },
}, null, 2));

await ensureLink(path.join(root, 'themes'), path.join(extension, 'themes'));
await ensureLink(path.join(root, 'syntaxes'), path.join(extension, 'syntaxes'));
await mkdir(extensionsDir, { recursive: true });
await ensureLink(extension, link);

console.log(`Linked local preview: ${link}`);
console.log('Reload Window once, select Ectoplasm Dev, then run npm run watch.');