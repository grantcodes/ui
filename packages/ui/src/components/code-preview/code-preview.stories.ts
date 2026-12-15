import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesCodePreview } from './code-preview.component.js';
import './code-preview.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-code-preview');

type StoryArgs = Partial<GrantCodesCodePreview>;

const jsCode = `
import { thing } from "module";

const a = 1;
const b = 2;
const url = "https://example.com/a/very/long/path/that/keeps/going/without/any/spaces/so/only/a/break/rule/can/wrap/it/inside/the/preview/box"; // and a long comment that runs well past the edge of the preview so the line has to scroll or wrap

console.log(a + b);

export default thing;
`;

const htmlCode = `
<div>
  <h1>Hello, World</h1>
  <grantcodes-code-preview language="html"></grantcodes-code-preview>
</div>
`;

const cssCode = `
body {
  font-family: "Arial", sans-serif;
  color: #333;
}
`;

const meta = {
  title: 'Components/CodePreview',
  component: 'grantcodes-code-preview',
  args: {
    ...args,
    language: 'javascript',
    theme: 'aurora-x',
    text: jsCode,
  },
  argTypes: { ...argTypes, text: { control: 'text', description: 'The code (the `text` property)' } },
  render: (props: StoryArgs) => html`
    <grantcodes-code-preview language=${props.language ?? 'html'} theme=${props.theme ?? 'aurora-x'} ?wrap=${props.wrap ?? false} .text=${props.text ?? ''}></grantcodes-code-preview>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

/** Plain preformatted text first, then Shiki's highlighting once it loads. */
export const CodePreview = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const preview = canvasElement.querySelector('grantcodes-code-preview')!;
    await waitFor(() => expect(preview.querySelector('pre.shiki')).not.toBeNull(), { timeout: 10000 });
    await expect(preview.querySelector('pre')).toHaveTextContent('console.log(a + b);');
    // The code font, not the body font the page inherits.
    await expect(getComputedStyle(preview.querySelector('pre')!).fontFamily).not.toBe(getComputedStyle(document.body).fontFamily);
    // Long lines scroll sideways by default.
    const pre = preview.querySelector('pre')!;
    await expect(pre.scrollWidth).toBeGreaterThan(pre.clientWidth);
  },
};

/** `wrap` breaks long lines, even unbroken tokens such as URLs, instead of scrolling. */
export const WrappedCodePreview = {
  args: { wrap: true },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const preview = canvasElement.querySelector('grantcodes-code-preview')!;
    await waitFor(() => expect(preview.querySelector('pre.shiki')).not.toBeNull(), { timeout: 10000 });
    const pre = preview.querySelector('pre')!;
    await expect(pre.scrollWidth).toBeLessThanOrEqual(pre.clientWidth);
    const longLine = [...pre.querySelectorAll('.line')].find((line) => line.textContent?.includes('example.com'))!;
    await expect(longLine.getClientRects().length).toBeGreaterThan(2);
  },
};

/** Markup is shown as code, not parsed. */
export const HTMLCodePreview = {
  args: {
    language: 'html',
    text: htmlCode,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const preview = canvasElement.querySelector('grantcodes-code-preview')!;
    await expect(preview.querySelector('h1')).toBeNull();
    await expect(preview.querySelector('pre')).toHaveTextContent('<h1>Hello, World</h1>');
  },
};

export const CSSCodePreview = {
  args: {
    language: 'css',
    text: cssCode,
  },
};
