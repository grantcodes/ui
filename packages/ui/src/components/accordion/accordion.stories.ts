import { html } from 'lit';
import { expect, userEvent } from 'storybook/test';
import './accordion.js';

const meta = {
  title: 'Components/Accordion',
  component: 'grantcodes-accordion',
};

export default meta;

export const Accordion = {
  render: () => html`
    <grantcodes-accordion>
      <details>
        <summary>What is this?</summary>
        <p>A list of native disclosures with the library's styling.</p>
      </details>
      <details>
        <summary>How do I use it?</summary>
        <p>Put <code>&lt;details&gt;</code> elements inside a grantcodes-accordion.</p>
      </details>
      <details open>
        <summary>Can I put rich content inside?</summary>
        <p>Yes: paragraphs, <strong>emphasis</strong>, lists and images all work.</p>
        <ul>
          <li>Paragraphs</li>
          <li>Lists</li>
        </ul>
      </details>
    </grantcodes-accordion>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const [first, , third] = canvasElement.querySelectorAll('details');
    await expect(third.open).toBe(true);
    await userEvent.click(first.querySelector('summary')!);
    await expect(first.open).toBe(true);
    await expect(getComputedStyle(first.querySelector('summary')!, '::after').content).toBe('""');
  },
};

/** A shared `name` lets only one disclosure stay open. */
export const Exclusive = {
  render: () => html`
    <grantcodes-accordion>
      <details name="faq" open>
        <summary>First</summary>
        <p>First answer.</p>
      </details>
      <details name="faq">
        <summary>Second</summary>
        <p>Second answer.</p>
      </details>
    </grantcodes-accordion>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const [first, second] = canvasElement.querySelectorAll('details');
    await userEvent.click(second.querySelector('summary')!);
    await expect(second.open).toBe(true);
    await expect(first.open).toBe(false);
  },
};
