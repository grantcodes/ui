import { html } from 'lit';
import { expect } from 'storybook/test';

// This default export determines where your story goes in the story list
const meta = {
  title: 'Styles/Elements',
  // component: "grantcodes-elements",
};

export default meta;

export const Image = {
  args: {
    width: 400,
    height: 400,
  },
  render: ({ width, height }: any) =>
    html`<img
      width="${width}"
      height="${height}"
      src="https://placehold.co/${width}x${height}"
    />`,
};

export const Figure = {
  args: {},
  render: () =>
    html`<figure>
      <img width="800" height="600" src="https://placehold.co/800x600" />
      <figcaption>This is a caption</figcaption>
    </figure>`,
};

export const Link = {
  args: {
    text: 'This is a link',
  },
  render: ({ text }: any) => html`<a href="#">${text}</a>`,
};

export const Button = {
  args: {
    text: 'This is a button',
    disabled: false,
  },
  render: ({ text }: any) => html`<button>${text}</button>`,
};

export const Input = {
  args: {
    placeholder: 'This is an input',
  },
  render: ({ placeholder }: any) => html`<input placeholder="${placeholder}" />`,
};

export const Label = {
  args: {
    text: 'This is a label',
  },
  render: ({ text }: any) => html`<label>${text}</label>`,
};

/**
 * A single select takes the theme where customizable select is supported (a themed picker with a
 * checkmark), and the native picker with the library chevron elsewhere. A multi-select keeps its
 * native list box. A selected option too long for the select stays on one line and is truncated.
 */
export const Select = {
  args: {},
  render: () => html`<select aria-label="Single">
      <option value="1">Option 1</option>
      <option value="2" selected>Option 2</option>
      <option value="3">Option 3</option>
      <optgroup label="More">
        <option value="4">Option 4</option>
        <option value="5" disabled>Option 5</option>
      </optgroup>
    </select>
    <select aria-label="Multiple" multiple>
      <option value="1">Option 1</option>
      <option value="2">Option 2</option>
    </select>
    <select aria-label="Short" style="inline-size: 150px">
      <option>All</option>
    </select>
    <select aria-label="Long" style="inline-size: 150px">
      <option>All projects and archived projects</option>
    </select>`,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const [single, multiple, short, long] = canvasElement.querySelectorAll('select');
    await expect(getComputedStyle(multiple!).appearance).not.toMatch(/none|base-select/);
    await expect(short!.getBoundingClientRect().height).toBe(single!.getBoundingClientRect().height);
    await expect(long!.getBoundingClientRect().height).toBe(short!.getBoundingClientRect().height);
    if (!CSS.supports('appearance', 'base-select')) {
      await expect(getComputedStyle(single!).appearance).toBe('none');
      return;
    }
    // Synthetic clicks can't open a picker, so check the themed styles directly.
    await expect(getComputedStyle(single!).appearance).toBe('base-select');
    await expect(getComputedStyle(single!).backgroundImage).toBe('none');
    const selected = single!.querySelector('option:checked')!;
    await expect(getComputedStyle(selected).backgroundColor).toBe('rgba(0, 0, 0, 0)');

    // Nor force :hover or :focus-visible, so check the option state rule. It must keep the reset's
    // outline style: resetting it (as `outline: none` does) flashes a ring when the pointer leaves.
    const styleRules = (rules: CSSRuleList): CSSStyleRule[] =>
      [...rules].flatMap((rule) => {
        if (rule instanceof CSSStyleRule) return [rule];
        if (rule instanceof CSSImportRule) return rule.styleSheet ? styleRules(rule.styleSheet.cssRules) : [];
        return rule instanceof CSSGroupingRule ? styleRules(rule.cssRules) : [];
      });
    const stateRules = [...document.styleSheets]
      .flatMap((sheet) => styleRules(sheet.cssRules))
      .filter(({ selectorText }) => /option\b.*:hover.*:focus-visible/.test(selectorText));
    await expect(stateRules).not.toHaveLength(0);
    for (const { style } of stateRules) {
      await expect(style.background).not.toBe('');
      await expect(style.outlineStyle).toBe('');
      await expect(style.outlineWidth).toBe('');
    }
  },
};

export const Textarea = {
  args: {
    placeholder: 'This is a textarea',
  },
  render: ({ placeholder }: any) => html`<textarea placeholder="${placeholder}"></textarea>`,
};

export const Checkbox = {
  args: {},
  render: () => html`<input type="checkbox" />`,
};

export const Radio = {
  args: {
    text: 'This is a radio',
  },
  render: () => html`<input type="radio" />`,
};

export const Table = {
  render: () => html`<table>
    <caption>Keyboard shortcuts</caption>
    <thead>
      <tr><th scope="col">Action</th><th scope="col">Keys</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">Open new post editor</th><td><kbd><kbd>Ctrl</kbd>+<kbd>N</kbd></kbd></td></tr>
      <tr><th scope="row">Next channel</th><td><kbd>J</kbd> <kbd>↓</kbd> <kbd>Space</kbd></td></tr>
      <tr><th scope="row">Previous channel</th><td><kbd>K</kbd> <kbd>↑</kbd></td></tr>
    </tbody>
  </table>`,
};

export const Keyboard = {
  render: () =>
    html`<p>Press <kbd>?</kbd> for help, or <kbd><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd></kbd> to search.</p>`,
};

export const DescriptionList = {
  render: () => html`<dl>
    <dt>Feed</dt><dd>aaronparecki.com</dd>
    <dt>Updated</dt><dd>10 minutes ago</dd>
    <div><dt>Delivery</dt><dd>Live updates</dd></div>
  </dl>`,
};

/**
 * `<hr>` takes the theme's signature divider: a squiggle in grantcodes and todomap, a rule with a diamond in
 * grantina and a plain line in wireframe.
 */
export const Divider = {
  render: () => html`<p>Hi! I'm Grant. I make fun, accessible, sustainable websites.</p>
    <hr />
    <p>Here's what I've been working on lately.</p>`,
  play: async ({ canvasElement }: any) => {
    const hr = canvasElement.querySelector('hr');
    await expect(getComputedStyle(hr).maskImage).not.toBe('none');
  },
};

export const DetailsSummary = {
  args: {
    exclusive: false,
  },
  argTypes: {},
  render: ({ exclusive }: any) => html`
		<details name=${exclusive ? 'accordion' : ''}>
			<summary>Summary</summary>
			Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, ratione ad Suscipit, impedit ipsa sed soluta sapiente totam Voluptatibus, corporis.
		</details>
		<details name=${exclusive ? 'accordion' : ''}>
			<summary>Summary</summary>
			Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, ratione ad Suscipit, impedit ipsa sed soluta sapiente totam Voluptatibus, corporis.
		</details>
	`,
};
