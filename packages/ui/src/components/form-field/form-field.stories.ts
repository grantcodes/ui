import { html } from 'lit';
import { expect, userEvent } from 'storybook/test';
import './form-field.js';
import '../button/button.js';

const meta = {
  title: 'Components/Form Field',
  component: 'grantcodes-form-field',
};

export default meta;

export const FormField = {
  render: () => html`
    <grantcodes-form-field>
      <label>Email</label>
      <input type="email" name="email" />
    </grantcodes-form-field>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    await userEvent.click(canvasElement.querySelector('label')!);
    await expect(canvasElement.querySelector('input')).toHaveFocus();
  },
};

export const WithHelpAndError = {
  render: () => html`
    <grantcodes-form-field>
      <label>Email</label>
      <input type="email" name="email" value="not-an-email" />
      <p slot="help">We only use this for receipts.</p>
      <p slot="error">Enter a valid email address.</p>
    </grantcodes-form-field>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const input = canvasElement.querySelector('input')!;
    await expect(input).toHaveAccessibleName('Email');
    await expect(input).toBeInvalid();
    await expect(input).toHaveAccessibleDescription(
      'Enter a valid email address. We only use this for receipts.',
    );
  },
};

export const WithSelect = {
  render: () => html`
    <grantcodes-form-field>
      <label>Favourite colour</label>
      <select name="colour">
        <option>Red</option>
        <option>Green</option>
        <option>Blue</option>
      </select>
    </grantcodes-form-field>
  `,
};

export const WithTextarea = {
  render: () => html`
    <grantcodes-form-field>
      <label>Message</label>
      <textarea name="message"></textarea>
    </grantcodes-form-field>
  `,
};

/** A checkbox written before its label sits on one row with it. */
export const WithCheckbox = {
  render: () => html`
    <grantcodes-form-field>
      <input type="checkbox" name="terms" />
      <label>Accept the terms</label>
      <p slot="help">You can withdraw at any time.</p>
    </grantcodes-form-field>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const checkbox = canvasElement.querySelector('input')!;
    const label = canvasElement.querySelector('label')!;
    await expect(checkbox.getBoundingClientRect().top).toBeCloseTo(
      label.getBoundingClientRect().top,
      -1,
    );
    await userEvent.click(label);
    await expect(checkbox).toBeChecked();
  },
};

/** The outer field's error describes the fieldset; each option is its own field. */
export const RadioGroup = {
  render: () => html`
    <grantcodes-form-field>
      <fieldset>
        <legend>Contact preference</legend>
        <grantcodes-form-field>
          <input type="radio" name="contact" value="email" />
          <label>Email</label>
        </grantcodes-form-field>
        <grantcodes-form-field>
          <input type="radio" name="contact" value="phone" />
          <label>Phone</label>
        </grantcodes-form-field>
      </fieldset>
      <p slot="error">Choose one option.</p>
    </grantcodes-form-field>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const fieldset = canvasElement.querySelector('fieldset')!;
    await expect(fieldset).toHaveAccessibleName('Contact preference');
    await expect(fieldset).toHaveAccessibleDescription('Choose one option.');
    await userEvent.click(canvasElement.querySelectorAll('label')[1]);
    await expect(canvasElement.querySelector('input[value="phone"]')).toBeChecked();
  },
};

/** In a form, with a submit button: native submission sees the control. */
export const InAForm = {
  render: () => html`
    <form style="display: grid; gap: var(--g-spacing-md); max-inline-size: 24rem">
      <grantcodes-form-field>
        <label>Name</label>
        <input name="name" required />
      </grantcodes-form-field>
      <grantcodes-button><button type="submit">Send</button></grantcodes-button>
    </form>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const form = canvasElement.querySelector('form')!;
    const values: (FormDataEntryValue | null)[] = [];
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      values.push(new FormData(form).get('name'));
    });
    await userEvent.type(canvasElement.querySelector('input')!, 'Grant{Enter}');
    await expect(values).toEqual(['Grant']);
  },
};
