import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const monorepoRoot = path.resolve(packageRoot, '..', '..');
const astroBin = path.join(packageRoot, 'node_modules', 'astro', 'bin', 'astro.mjs');

function buildFixture(directory) {
  fs.mkdirSync(path.join(directory, 'src', 'pages'), { recursive: true });
  fs.mkdirSync(path.join(directory, 'node_modules', '@grantcodes'), { recursive: true });
  for (const name of ['astro', 'lit']) {
    fs.symlinkSync(path.join(packageRoot, 'node_modules', name), path.join(directory, 'node_modules', name), 'dir');
  }
  fs.symlinkSync(packageRoot, path.join(directory, 'node_modules', '@grantcodes', 'astro'), 'dir');
  for (const name of ['ui', 'style-dictionary']) {
    fs.symlinkSync(path.join(monorepoRoot, 'packages', name), path.join(directory, 'node_modules', '@grantcodes', name), 'dir');
  }
  fs.writeFileSync(
    path.join(directory, 'astro.config.mjs'),
    `import { defineConfig } from 'astro/config';\nimport ui from '${pathToFileURL(path.join(packageRoot, 'src', 'index.ts')).href}';\nexport default defineConfig({ integrations: [ui()] });\n`,
  );
  // A constructor without a client directive, registered again by a plain page script.
  fs.writeFileSync(
    path.join(directory, 'src', 'pages', 'index.astro'),
    `---
import { GrantCodesCard } from '@grantcodes/ui/components/card/index.js';
---
<html>
  <body>
    <GrantCodesCard><h2 slot="header">Title</h2><p>Body</p></GrantCodesCard>
    <script>import '@grantcodes/ui/components/card/card.js';</script>
  </body>
</html>
`,
  );
  try {
    execFileSync(process.execPath, [astroBin, 'build'], { cwd: directory, stdio: 'pipe' });
  } catch (error) {
    throw new Error(`astro build failed:\n${error.stderr}`);
  }
}

function serve(root) {
  const server = http.createServer((request, response) => {
    let file = path.join(root, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    const type = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html';
    response.writeHead(200, { 'content-type': type }).end(fs.readFileSync(file));
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

describe('@grantcodes/astro hydration support on pages without islands', () => {
  let directory;
  let server;
  let browser;

  before(async () => {
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'astro-hydration-test-'));
    buildFixture(directory);
    server = await serve(path.join(directory, 'dist'));
    browser = await chromium.launch();
  });

  after(async () => {
    await browser?.close();
    server?.close();
    if (directory) fs.rmSync(directory, { recursive: true, force: true });
  });

  it('hydrates a server-rendered element registered by a plain script without a duplicate render', async () => {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error));
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const cards = await page.evaluate(async () => {
      await customElements.whenDefined('grantcodes-card');
      const card = document.querySelector('grantcodes-card');
      await card.updateComplete;
      return card.shadowRoot.querySelectorAll('.card').length;
    });
    assert.deepEqual(errors, []);
    assert.equal(cards, 1);
  });
});
