import { strict as assert } from 'node:assert';
import { describe, it } from 'node:test';
import { blobPath, topographyPaths } from './topography.js';

describe('topographyPaths', () => {
  it('gives the same rings for the same seed and different rings for another', () => {
    assert.deepEqual(topographyPaths(42).paths, topographyPaths(42).paths);
    assert.notDeepEqual(topographyPaths(42).paths, topographyPaths(43).paths);
  });

  it('gives each ring a fill closed to the corner and an open outline without those straight edges', () => {
    const { paths } = topographyPaths(7, 4);
    assert.equal(paths.length, 4);
    for (const { fill, line } of paths) {
      assert.match(fill, /^M0 0L.*Z$/);
      assert.doesNotMatch(line, /^M0 0|Z$/);
    }
  });

  it('gives a different closed blob for each seed', () => {
    assert.equal(blobPath(3), blobPath(3));
    assert.notEqual(blobPath(3), blobPath(4));
    assert.match(blobPath(3), /^M.*Z$/);
  });

  it('flips the rings into the requested corner', () => {
    const { transform } = topographyPaths(1);
    assert.equal(transform('top-left'), '');
    assert.equal(transform('bottom-right'), 'translate(100 100) scale(-1 -1)');
  });
});
