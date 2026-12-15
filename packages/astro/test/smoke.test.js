import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const monorepoRoot = path.resolve(packageRoot, '..', '..');
const packagePaths = {
  astro: packageRoot,
  ui: path.join(monorepoRoot, 'packages', 'ui'),
  styleDictionary: path.join(monorepoRoot, 'packages', 'style-dictionary'),
};

function packPackages(tarballDirectory) {
  return Object.fromEntries(
    Object.entries(packagePaths).map(([key, packagePath]) => {
      const packageJson = JSON.parse(fs.readFileSync(path.join(packagePath, 'package.json'), 'utf8'));
      execFileSync('pnpm', ['pack', '--pack-destination', tarballDirectory], {
        cwd: packagePath,
        stdio: 'pipe',
      });
      const filename = `${packageJson.name.replace('@', '').replace('/', '-')}-${packageJson.version}.tgz`;
      return [key, path.join(tarballDirectory, filename)];
    }),
  );
}

function buildConsumer(astroVersion) {
  const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'astro-smoke-test-'));

  try {
    const tarballDirectory = path.join(tempDirectory, 'tarballs');
    fs.mkdirSync(tarballDirectory);
    const tarballs = packPackages(tarballDirectory);
    fs.mkdirSync(path.join(tempDirectory, 'src', 'pages'), { recursive: true });

    const localDependencies = {
      '@grantcodes/astro': `file:${tarballs.astro}`,
      '@grantcodes/ui': `file:${tarballs.ui}`,
      '@grantcodes/style-dictionary': `file:${tarballs.styleDictionary}`,
    };
    fs.writeFileSync(
      path.join(tempDirectory, 'package.json'),
      JSON.stringify(
        {
          name: 'astro-smoke-test',
          private: true,
          type: 'module',
          dependencies: {
            ...localDependencies,
            astro: astroVersion,
          },
          overrides: localDependencies,
        },
        null,
        2,
      ),
    );
    fs.writeFileSync(
      path.join(tempDirectory, 'astro.config.mjs'),
      [
        "import { defineConfig } from 'astro/config';",
        "import ui from '@grantcodes/astro';",
        'export default defineConfig({ integrations: [ui()] });',
      ].join('\n'),
    );
    fs.writeFileSync(
      path.join(tempDirectory, 'src', 'pages', 'index.astro'),
      [
        '---',
        "import { Cta } from '@grantcodes/astro/blocks';",
        '---',
        '<html>',
        '  <body>',
        '    <Cta heading="Smoke test" actions={[{ label: "Go", href: "/go" }]} />',
        '  </body>',
        '</html>',
        '',
      ].join('\n'),
    );

    execFileSync('npm', ['install'], { cwd: tempDirectory, stdio: 'pipe', timeout: 300000 });
    execFileSync(path.join(tempDirectory, 'node_modules', '.bin', 'astro'), ['build'], {
      cwd: tempDirectory,
      stdio: 'pipe',
      timeout: 300000,
    });

    const html = fs.readFileSync(path.join(tempDirectory, 'dist', 'index.html'), 'utf8');
    // The block writes plain markup: a heading and a link styled by grantcodes-button.
    assert.match(html, /<grantcodes-cta[^>]*>\s*<h2>Smoke test<\/h2>/);
    assert.match(html, /<grantcodes-button>\s*<a href="\/go">Go<\/a>\s*<\/grantcodes-button>/);
    // No block imports button-group: ui()'s autoloader loads it, in a chunk of its own.
    const assets = path.join(tempDirectory, 'dist', '_astro');
    const chunks = fs.readdirSync(assets).map((file) => fs.readFileSync(path.join(assets, file), 'utf8'));
    assert.ok(
      chunks.some((chunk) => chunk.includes('grantcodes-button-group') && !chunk.includes('grantcodes-map')),
      'no button-group chunk',
    );
  } finally {
    fs.rmSync(tempDirectory, { recursive: true, force: true });
  }
}

describe('@grantcodes/astro tarball smoke test', () => {
  for (const astroVersion of ['7.0.0', '7.3.5']) {
    it(`builds an external consumer with Astro ${astroVersion}`, () => {
      buildConsumer(astroVersion);
    });
  }
});
