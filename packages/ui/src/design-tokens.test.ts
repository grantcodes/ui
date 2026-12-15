import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

// A var() pointing at a token nobody defines falls back silently, so every --g-* token the
// CSS, stories and inline styles read must come from each theme's token CSS, from ui CSS, or
// be an override hook declared with @cssprop.

const srcDir = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(srcDir, '..');

const sourceFiles = (extension: string) =>
  fs
    .readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(extension))
    .map((file) => path.join(srcDir, file));

const definedIn = (css: string) => new Set([...css.matchAll(/(--g-[\w-]+)\s*:/g)].map((m) => m[1]));

// Theme files import the token CSS consumers load, so read exactly those.
const themes = sourceFiles('.css')
  .filter((file) => path.dirname(file) === path.join(srcDir, 'css', 'themes'))
  .map((file) => {
    const imports = [
      ...fs
        .readFileSync(file, 'utf8')
        .matchAll(/@import "(@grantcodes\/style-dictionary\/[^"]+\/css[^"]*)"/g),
    ];
    const css = imports
      .map(([, specifier]) =>
        fs.readFileSync(fileURLToPath(import.meta.resolve(specifier)), 'utf8'),
      )
      .join('\n');
    return { name: path.basename(file, '.css'), defined: definedIn(css) };
  });

const uiDefined = definedIn(
  sourceFiles('.css')
    .map((file) => fs.readFileSync(file, 'utf8'))
    .join('\n'),
);

const manifest = JSON.parse(
  fs.readFileSync(path.join(pkgRoot, 'dist', 'custom-elements.json'), 'utf8'),
);
const hooks = new Set<string>(
  manifest.modules.flatMap((module: { declarations?: { cssProperties?: { name: string }[] }[] }) =>
    (module.declarations ?? []).flatMap((declaration) =>
      (declaration.cssProperties ?? []).map(({ name }) => name),
    ),
  ),
);

describe('design tokens', () => {
  it('found the theme token CSS', () => {
    assert.ok(themes.length > 0);
    for (const theme of themes)
      assert.ok(theme.defined.size > 0, `${theme.name} defines no tokens`);
  });

  it('defines every --g-* token read by CSS and TypeScript in every theme', () => {
    const usedIn = new Map<string, Set<string>>();
    for (const file of [...sourceFiles('.css'), ...sourceFiles('.ts')]) {
      // Skip names built at runtime, such as `var(--g-color-${name})`.
      for (const [, name] of fs
        .readFileSync(file, 'utf8')
        .matchAll(/var\(\s*(--g-[\w-]+)(?![\w$-])/g)) {
        if (!usedIn.has(name)) usedIn.set(name, new Set());
        usedIn.get(name)?.add(path.relative(srcDir, file));
      }
    }

    const offenders = [...usedIn]
      .filter(([name]) => !uiDefined.has(name) && !hooks.has(name))
      .map(([name, files]) => {
        const missing = themes
          .filter((theme) => !theme.defined.has(name))
          .map((theme) => theme.name);
        return missing.length === 0
          ? ''
          : `${name} (missing in ${missing.join(', ')}; used in ${[...files].join(', ')})`;
      })
      .filter(Boolean)
      .sort();

    assert.equal(offenders.length, 0, `Undefined design tokens:\n${offenders.join('\n')}`);
  });
});
