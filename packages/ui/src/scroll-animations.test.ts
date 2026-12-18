import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { transform } from 'lightningcss';

// A scroll-driven animation with a 0s duration does not follow the scroll. Lightning CSS (Vite's
// minifier) expands the `animation` shorthand and writes `animation-duration: 0s`, so each rule
// that starts one must keep an `auto` duration through minification.

const srcDir = path.dirname(fileURLToPath(import.meta.url));

const scrollDriven = fs
  .readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.css'))
  .map((file) => path.join(srcDir, file))
  .filter((file) => fs.readFileSync(file, 'utf8').includes('animation-timeline:'));

const minify = (file: string) =>
  transform({ filename: file, code: fs.readFileSync(file), minify: true }).code.toString();

describe('scroll-driven animations', () => {
  it('are found', () => {
    assert.ok(scrollDriven.length > 0);
  });

  for (const file of scrollDriven) {
    it(`keep an auto duration after minifying ${path.relative(srcDir, file)}`, () => {
      const blocks = [...minify(file).matchAll(/\{([^{}]*)\}/g)].map((match) => match[1] ?? '');
      const animated = blocks.filter(
        (block) => block.includes('animation-timeline:') && /animation(-name)?:/.test(block),
      );
      assert.ok(animated.length > 0);
      for (const block of animated) {
        assert.doesNotMatch(block, /animation-duration:0s/);
        assert.match(block, /animation-duration:auto/);
      }
    });
  }
});
