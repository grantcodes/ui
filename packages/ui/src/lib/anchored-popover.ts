import { generateId } from './generate-id.js';

const FOCUSABLE =
  'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [contenteditable="true"], [tabindex]:not([tabindex="-1"])';

/** The native control a trigger stands for: itself, or the button or link inside a grantcodes-button. */
export function controlOf(trigger: HTMLElement): HTMLElement {
  if (trigger.matches('button, a')) return trigger;
  return trigger.querySelector<HTMLElement>(':scope > :is(button, a)') ?? trigger;
}

/**
 * Makes `panel` an auto popover that `trigger` toggles natively through `popovertarget`, so the
 * browser handles toggling, Escape, light dismiss, `aria-expanded` and focus return. Works for a
 * native button and for one inside grantcodes-button.
 */
export function linkPopover(trigger: HTMLElement, panel: HTMLElement, prefix: string) {
  if (!panel.hasAttribute('popover')) panel.setAttribute('popover', 'auto');
  panel.id ||= generateId(prefix);
  controlOf(trigger).setAttribute('popovertarget', panel.id);
}

export function isOpen(panel: HTMLElement | null) {
  return Boolean(panel?.matches(':popover-open'));
}

/** Shows or hides `panel` to match `open`. */
export function syncPopover(panel: HTMLElement | null, trigger: HTMLElement | null, open: boolean) {
  if (!panel || open === isOpen(panel)) return;
  if (open) panel.showPopover(trigger ? { source: controlOf(trigger) } : undefined);
  else panel.hidePopover();
}

export function firstFocusable(root: HTMLElement): HTMLElement | null {
  return (
    [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].find(
      (element) => !element.closest('[hidden], [inert]'),
    ) ?? null
  );
}
