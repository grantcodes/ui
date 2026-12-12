import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup } from '../../test-utils/index.js';
import type { GrantCodesCodePreview } from './code-preview.component.js';
import './code-preview.js';

describe('grantcodes-code-preview', () => {
  let element: GrantCodesCodePreview;

  afterEach(() => cleanup(element));

  it('shows its text child as plain preformatted code before highlighting', () => {
    element = document.createElement('grantcodes-code-preview') as GrantCodesCodePreview;
    element.textContent = '  <h1>Hi</h1>  ';
    document.body.append(element);
    assert.equal(element.querySelector('h1'), null);
    assert.equal(element.querySelector('pre code')?.textContent, '<h1>Hi</h1>');
    assert.equal(element.language, 'html');
    assert.equal(element.theme, 'aurora-x');
  });
});
