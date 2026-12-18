import { Elena } from '../../lib/elena.js';

/**
 * Stacks native `<details>` disclosures as an accordion. Give the details a shared `name` to
 * let only one stay open.
 *
 * ```html
 * <grantcodes-accordion>
 *   <details name="faq">
 *     <summary>Do you ship abroad?</summary>
 *     <p>Yes, to most countries.</p>
 *   </details>
 * </grantcodes-accordion>
 * ```
 *
 * @displayName Accordion
 * @status beta
 * @slot - `<details>` elements, each starting with a `<summary>`.
 * @cssprop [--g-accordion-content-padding=var(--g-spacing-md)] - Padding around each disclosure's content; `0` lets content such as a scroll fade fill it and pad itself.
 */
export class GrantCodesAccordion extends Elena(HTMLElement) {
  static tagName = 'grantcodes-accordion';
}
