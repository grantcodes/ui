import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const monorepoRoot = path.resolve(packageRoot, '..', '..');
const astroBin = path.join(packageRoot, 'node_modules', 'astro', 'bin', 'astro.mjs');

export function fileUrl(...segments) {
  return pathToFileURL(path.join(...segments)).href;
}

/**
 * Builds a one-page Astro site against this package's source with the ui() integration and returns
 * the page's HTML. `page` gets the fixture directory and returns the .astro source.
 */
export function buildPage(page) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'astro-blocks-test-'));
  fs.cpSync(path.join(packageRoot, 'src'), path.join(directory, 'src'), { recursive: true });
  fs.mkdirSync(path.join(directory, 'src', 'pages'), { recursive: true });
  fs.mkdirSync(path.join(directory, 'node_modules', '@grantcodes'), { recursive: true });
  fs.symlinkSync(path.join(packageRoot, 'node_modules', 'astro'), path.join(directory, 'node_modules', 'astro'), 'dir');
  fs.symlinkSync(path.join(packageRoot, 'node_modules', 'marked'), path.join(directory, 'node_modules', 'marked'), 'dir');
  fs.symlinkSync(path.join(packageRoot, 'node_modules', 'htmlparser2'), path.join(directory, 'node_modules', 'htmlparser2'), 'dir');
  fs.mkdirSync(path.join(directory, 'node_modules', '@elenajs'), { recursive: true });
  fs.symlinkSync(path.join(packageRoot, 'node_modules', '@elenajs', 'ssr'), path.join(directory, 'node_modules', '@elenajs', 'ssr'), 'dir');
  fs.symlinkSync(packageRoot, path.join(directory, 'node_modules', '@grantcodes', 'astro'), 'dir');
  fs.symlinkSync(path.join(monorepoRoot, 'packages', 'ui'), path.join(directory, 'node_modules', '@grantcodes', 'ui'), 'dir');
  fs.symlinkSync(path.join(monorepoRoot, 'packages', 'style-dictionary'), path.join(directory, 'node_modules', '@grantcodes', 'style-dictionary'), 'dir');

  fs.writeFileSync(
    path.join(directory, 'astro.config.mjs'),
    `import { defineConfig } from 'astro/config';\nimport ui from '${fileUrl(packageRoot, 'src', 'index.ts')}';\nexport default defineConfig({ integrations: [ui()] });\n`,
  );
  fs.writeFileSync(path.join(directory, 'src', 'pages', 'index.astro'), page(directory));

  try {
    execFileSync(process.execPath, [astroBin, 'build'], { cwd: directory, stdio: 'pipe' });
    return fs.readFileSync(path.join(directory, 'dist', 'index.html'), 'utf8');
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
}
