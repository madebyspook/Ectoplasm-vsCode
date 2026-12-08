const fs = require('node:fs/promises');
const path = require('node:path');

const scriptName = 'ectoplasm-glow.js';
const scriptHeader = '// Ectoplasm syntax glow: managed workbench script\n';
const start = '<!-- ECTOPLASM SYNTAX GLOW START -->';
const end = '<!-- ECTOPLASM SYNTAX GLOW END -->';
const injection = `${start}<script src="./${scriptName}"></script>${end}`;

async function readOptional(file) {
  try {
    return await fs.readFile(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function resolveWorkbench(appRoot) {
  for (const base of ['electron-browser', 'electron-sandbox']) {
    for (const name of ['workbench.esm.html', 'workbench.html']) {
      const html = path.join(appRoot, 'out', 'vs', 'code', base, 'workbench', name);
      if (await readOptional(html) !== null) {
        return { html, script: path.join(path.dirname(html), scriptName) };
      }
    }
  }

  throw new Error('Unsupported VS Code workbench layout.');
}

function removeInjection(html) {
  const clean = html.split(injection).join('');

  if (clean.includes(start) || clean.includes(end) || clean.includes(scriptName)) {
    throw new Error('Unrecognized Ectoplasm injection.');
  }

  return clean;
}

async function atomicWrite(file, content) {
  const mode = (await fs.stat(file).catch(error => {
    if (error.code === 'ENOENT') return { mode: 0o644 };
    throw error;
  })).mode & 0o777;

  const temporary = `${file}.ectoplasm.tmp`;
  const handle = await fs.open(temporary, 'wx', mode);

  try {
    try {
      await handle.writeFile(content);
    } finally {
      await handle.close();
    }

    await fs.rename(temporary, file);
  } finally {
    await fs.rm(temporary, { force: true });
  }
}

async function setGlow(appRoot, enabled, script) {
  if (enabled && !script?.startsWith(scriptHeader)) {
    throw new Error('Invalid generated glow script.');
  }

  const files = await resolveWorkbench(appRoot);
  const lockFile = `${files.html}.ectoplasm-glow.lock`;
  const lock = await fs.open(lockFile, 'wx');

  try {
    const html = await fs.readFile(files.html, 'utf8');
    const clean = removeInjection(html);
    const previous = await readOptional(files.script);

    if (previous !== null && !previous.startsWith(scriptHeader)) {
      throw new Error('Glow script filename is occupied by an unrecognized file.');
    }

    if (enabled && !/<\/html\s*>\s*$/i.test(clean)) {
      throw new Error('Unrecognized workbench HTML.');
    }

    const next = enabled
      ? clean.replace(/(<\/html\s*>\s*)$/i, `${injection}$1`)
      : clean;

    if (enabled && previous !== script) {
      await atomicWrite(files.script, script);
    }

    try {
      if (html !== next) {
        if (await fs.readFile(files.html, 'utf8') !== html) {
          throw new Error('Workbench changed during the operation. Retry.');
        }

        await atomicWrite(files.html, next);
      }
    } catch (error) {
      if (enabled && previous !== script) {
        if (previous === null) await fs.rm(files.script, { force: true });
        else await atomicWrite(files.script, previous);
      }
      throw error;
    }

    if (!enabled && previous !== null) {
      await fs.rm(files.script);
    }
  } finally {
    await lock.close();
    await fs.rm(lockFile, { force: true });
  }
}

module.exports = { setGlow };
