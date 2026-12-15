import { html } from 'lit';
import { expect } from 'storybook/test';
import './card.js';
import '../button-group/button-group.js';
import '../button/button.js';
import '../map/map.js';

const meta = {
  title: 'Components/Card',
  component: 'grantcodes-card',
};

export default meta;

/** Header and footer run edge to edge; the content between them is padded. */
export const Card = {
  render: () => html`
    <grantcodes-card style="max-inline-size: 24rem">
      <h3 slot="header">Card header</h3>
      <p>Here is the card content.</p>
      <grantcodes-button-group slot="footer" aria-label="Card actions">
        <grantcodes-button><button type="button">Action 1</button></grantcodes-button>
        <grantcodes-button><button type="button">Action 2</button></grantcodes-button>
      </grantcodes-button-group>
    </grantcodes-card>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const card = canvasElement.querySelector('grantcodes-card')!.getBoundingClientRect();
    const header = canvasElement.querySelector('[slot="header"]')!.getBoundingClientRect();
    const footer = canvasElement.querySelector('[slot="footer"]')!.getBoundingClientRect();
    const content = canvasElement.querySelector('p')!.getBoundingClientRect();
    await expect(header.left).toBeCloseTo(card.left + 1, 0);
    await expect(header.top).toBeCloseTo(card.top + 1, 0);
    await expect(footer.bottom).toBeCloseTo(card.bottom - 1, 0);
    await expect(footer.left).toBeCloseTo(card.left + 1, 0);
    await expect(footer.right).toBeCloseTo(card.right - 1, 0);
    await expect(content.left).toBeGreaterThan(header.left);
    // A joined group as the footer: square corners, and its buttons touch.
    const group = canvasElement.querySelector<HTMLElement>('grantcodes-button-group')!;
    await expect(getComputedStyle(group).borderTopLeftRadius).toBe('0px');
    const [first, second] = [...group.querySelectorAll('button')].map((button) => button.getBoundingClientRect());
    await expect(second!.left).toBeCloseTo(first!.right, 0);
  },
};

/** The header can come after the content in the markup and still sits on top. */
export const HeaderAfterContent = {
  render: () => html`
    <grantcodes-card style="max-inline-size: 24rem">
      <p>Content first in the markup.</p>
      <h3 slot="header">Header</h3>
    </grantcodes-card>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const header = canvasElement.querySelector('[slot="header"]')!.getBoundingClientRect();
    await expect(header.top).toBeLessThan(canvasElement.querySelector('p')!.getBoundingClientRect().top);
  },
};

/** Media in the content runs edge to edge. */
export const CardWithWideImage = {
  render: () => html`
    <grantcodes-card style="max-inline-size: 320px;">
      <h3 slot="header">Card with a wide image</h3>
      <img src="https://placehold.co/1200x400" width="1200" height="400" alt="" />
      <p>The image runs edge to edge and keeps its aspect ratio.</p>
    </grantcodes-card>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const card = canvasElement.querySelector('grantcodes-card')!.getBoundingClientRect();
    const header = canvasElement.querySelector('[slot="header"]')!.getBoundingClientRect();
    const image = canvasElement.querySelector('img')!.getBoundingClientRect();
    await expect(image.left).toBeCloseTo(card.left + 1, 0);
    await expect(image.right).toBeCloseTo(card.right - 1, 0);
    await expect(image.top).toBeCloseTo(header.bottom, 0);
    await expect(image.height / image.width).toBeCloseTo(400 / 1200, 2);
  },
};

/** A map runs edge to edge inside a card and drops its own border and radius. */
export const CardWithMap = {
  render: () => html`
    <grantcodes-card style="max-inline-size: 480px;">
      <p>Checked in at Granollers.</p>
      <grantcodes-map lat="41.6083" lng="2.2875" zoom="15" label="Map of Granollers" height="14rem"></grantcodes-map>
    </grantcodes-card>
  `,
};

/** `flat` drops the frame so the card sits flush on a surface that already provides one. */
export const Flat = {
  render: () => html`
    <div style="padding: 1rem; background: var(--g-color-background-subtle);">
      <grantcodes-card flat>
        <h3 slot="header">Flat card</h3>
        <p>No background, border or radius; the padding stays.</p>
      </grantcodes-card>
    </div>
  `,
};

/** A card sized by its content, beside other content in the same container. */
export const CardWithSibling = {
  render: () => html`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
      <div class="with-sibling">
        <grantcodes-card><p>A short card.</p></grantcodes-card>
        <p>Content after the card.</p>
      </div>
      <div style="block-size: 20rem;">A taller grid item.</div>
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const wrapper = canvasElement.querySelector('.with-sibling')!.getBoundingClientRect();
    const card = canvasElement.querySelector('grantcodes-card')!.getBoundingClientRect();
    const after = canvasElement.querySelector('.with-sibling > p')!.getBoundingClientRect();
    // The card does not stretch to its stretched grid item's height, so the sibling follows it.
    await expect(card.height).toBeLessThan(wrapper.height / 2);
    await expect(after.top).toBeGreaterThanOrEqual(card.bottom);
  },
};

/** A card inside a link lifts on hover. */
export const CardInLink = {
  render: () => html`
    <a href="#" style="text-decoration: none; color: inherit; display: block;">
      <grantcodes-card>
        <h3 slot="header">Card in a link</h3>
        <p>This card is wrapped in an anchor and lifts on hover.</p>
      </grantcodes-card>
    </a>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await expect(getComputedStyle(canvasElement.querySelector('grantcodes-card')!).cursor).toBe('pointer');
  },
};
