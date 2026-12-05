import { strict as assert } from 'node:assert';
import { afterEach, describe, it } from 'node:test';
import { cleanup, click, fixture } from '../../test-utils/index.js';
import './toast.js';
import type { GrantCodesToast } from './toast.js';

describe('Toast Component', () => {
  let element: any;

  afterEach(() => {
    cleanup(element);
  });

  it('should render with default properties', async () => {
    element = await fixture('grantcodes-toast');
    assert.ok(element, 'Element should be created');
    assert.ok(element.shadowRoot, 'Element should have shadow root');
  });

  it('should have info variant by default', async () => {
    element = await fixture('grantcodes-toast');
    assert.strictEqual(element.variant, 'info', 'Default variant should be info');
  });

  it('should have 5000ms duration by default', async () => {
    element = await fixture('grantcodes-toast');
    assert.strictEqual(element.duration, 5000, 'Default duration should be 5000ms');
  });

  it('should have top-right position by default', async () => {
    element = await fixture('grantcodes-toast');
    assert.strictEqual(element.position, 'top-right', 'Default position should be top-right');
  });

  it('should be dismissible by default', async () => {
    element = await fixture('grantcodes-toast');
    assert.strictEqual(element.dismissible, true, 'Should be dismissible by default');
  });

  it('should render toast with correct variant class', async () => {
    element = await fixture('grantcodes-toast', {
      variant: 'success',
    });

    const toast = element.shadowRoot.querySelector('.toast--success');
    assert.ok(toast, 'Toast should have success variant class');
  });

  it('should render title when provided', async () => {
    element = await fixture('grantcodes-toast', {
      title: 'Test Title',
    });

    const title = element.shadowRoot.querySelector('.toast__title');
    assert.ok(title, 'Title element should exist');
    assert.strictEqual(title.textContent, 'Test Title', 'Title text should match');
  });

  it('should render no template text outside flex containers, which a host pre-wrap would show', async () => {
    element = await fixture('grantcodes-toast', { title: 'Question' });

    const root = element.shadowRoot;
    const text = [root, root.querySelector('.toast-frame__inner'), root.querySelector('.toast__message')]
      .flatMap((parent: ParentNode) => [...parent.childNodes])
      .filter((node: Node) => node.nodeType === element.TEXT_NODE)
      .map((node: Node) => node.textContent);
    assert.deepStrictEqual(text, []);
  });

  it('should not render title when not provided', async () => {
    element = await fixture('grantcodes-toast');

    const title = element.shadowRoot.querySelector('.toast__title');
    assert.ok(!title, 'Title element should not exist');
  });

  it('should render dismiss button when dismissible', async () => {
    element = await fixture('grantcodes-toast', {
      dismissible: true,
    });

    const closeButton = element.shadowRoot.querySelector('.toast__close');
    assert.ok(closeButton, 'Close button should exist');
  });

  it('should not render dismiss button when not dismissible', async () => {
    element = await fixture('grantcodes-toast', {
      dismissible: false,
    });

    const closeButton = element.shadowRoot.querySelector('.toast__close');
    assert.ok(!closeButton, 'Close button should not exist');
  });

  it('should have role=status', async () => {
    element = await fixture('grantcodes-toast');

    const toast = element.shadowRoot.querySelector('.toast');
    assert.strictEqual(toast.getAttribute('role'), 'status', 'Should have status role');
  });

  it('should render icon based on variant', async () => {
    element = await fixture('grantcodes-toast', {
      variant: 'success',
    });

    const icon = element.shadowRoot.querySelector('.toast__icon');
    assert.ok(icon, 'Icon should exist');
  });

  it('should emit dismiss event when dismissed', async () => {
    element = await fixture('grantcodes-toast', {
      dismissible: true,
      duration: 0, // Disable auto-dismiss
    });

    let dismissed = false;
    element.addEventListener('dismiss', () => {
      dismissed = true;
    });

    const closeButton = element.shadowRoot.querySelector('.toast__close');
    click(closeButton);

    // Wait a bit for animation
    await new Promise((resolve) => setTimeout(resolve, 350));

    assert.ok(dismissed, 'Dismiss event should have fired');
  });

  it('should support all variant types', async () => {
    const variants = ['info', 'success', 'warning', 'error'];

    for (const variant of variants) {
      element = await fixture('grantcodes-toast', { variant });
      const toast = element.shadowRoot.querySelector(`.toast--${variant}`);
      assert.ok(toast, `Toast should have ${variant} variant class`);
      cleanup(element);
    }
  });

  it('should announce errors assertively and other variants politely', async () => {
    element = await fixture('grantcodes-toast', { variant: 'error' });

    const errorToast = element.shadowRoot.querySelector('.toast--error');
    assert.strictEqual(errorToast.getAttribute('role'), 'alert', 'Errors should interrupt');

    const info: any = await fixture('grantcodes-toast', { variant: 'info' });
    const infoToast = info.shadowRoot.querySelector('.toast--info');
    assert.strictEqual(infoToast.getAttribute('role'), 'status', 'Other variants should wait');
    cleanup(info);
  });

  it('should hold the toast open while it is hovered', async () => {
    element = await fixture('grantcodes-toast', { duration: 60 });

    const toast = element.shadowRoot.querySelector('.toast');
    toast.dispatchEvent(new Event('mouseenter'));
    await new Promise((resolve) => setTimeout(resolve, 120));

    assert.ok(element.isConnected, 'A hovered toast must not auto-dismiss');
  });

  it('should restart the auto-dismiss timer when the pointer leaves', async () => {
    element = await fixture('grantcodes-toast', { duration: 60 });

    const toast = element.shadowRoot.querySelector('.toast');
    toast.dispatchEvent(new Event('mouseenter'));
    await new Promise((resolve) => setTimeout(resolve, 40));
    toast.dispatchEvent(new Event('mouseleave'));
    await new Promise((resolve) => setTimeout(resolve, 400));

    assert.strictEqual(
      element.isConnected,
      false,
      'Toast should dismiss once the pointer leaves',
    );
  });

  it('should remove the toast at once when nothing animates', async () => {
    element = await fixture('grantcodes-toast', { duration: 0 });

    click(element.shadowRoot.querySelector('.toast__close'));
    await new Promise((resolve) => setTimeout(resolve, 20));

    assert.strictEqual(element.isConnected, false, 'No exit animation to wait for');
  });

  it('should send focus back where it came from when a focused toast closes', async () => {
    const outside = document.createElement('button');
    document.body.appendChild(outside);
    element = await fixture('grantcodes-toast', { duration: 0 });

    const toast = element.shadowRoot.querySelector('.toast');
    toast.dispatchEvent(
      new window.FocusEvent('focusin', { bubbles: true, composed: true, relatedTarget: outside }),
    );
    const close = element.shadowRoot.querySelector('.toast__close');
    await close.updateComplete;
    close.shadowRoot.querySelector('button').focus();
    assert.ok(element.contains(document.activeElement), 'Focus starts inside the toast');

    click(close);
    await new Promise((resolve) => setTimeout(resolve, 20));

    assert.strictEqual(document.activeElement, outside, 'Focus must not fall to the page');
    outside.remove();
  });

  it('should wait for the exit transition before removing the toast', async () => {
    element = await fixture('grantcodes-toast', { dismissible: true, duration: 0 });
    let finish!: () => void;
    const finished = new Promise<void>((resolve) => {
      finish = resolve;
    });
    const frame = element.shadowRoot.querySelector('.toast-frame');
    frame.getAnimations = () => [{ finished }];

    click(element.shadowRoot.querySelector('.toast__close'));
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.ok(frame.classList.contains('toast-frame--closing'), 'Exit state should apply');
    assert.ok(element.isConnected, 'Toast should stay while its exit runs');

    finish();
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.strictEqual(element.isConnected, false, 'Toast should be removed');
  });
});

describe('Toast Container Component', () => {
  let element: any;

  afterEach(() => {
    cleanup(element);
  });

  it('should render toast container', async () => {
    element = await fixture('grantcodes-toast-container');
    assert.ok(element, 'Element should be created');
    assert.ok(element.shadowRoot, 'Element should have shadow root');
  });

  it('should have top-right position by default', async () => {
    element = await fixture('grantcodes-toast-container');
    assert.strictEqual(element.position, 'top-right', 'Default position should be top-right');
  });

  it('should render container with correct position class', async () => {
    element = await fixture('grantcodes-toast-container', {
      position: 'bottom-left',
    });

    const container = element.shadowRoot.querySelector('.toast-container--bottom-left');
    assert.ok(container, 'Container should have bottom-left position class');
  });

  it('should announce new toasts through live regions it renders up front', async () => {
    element = await fixture('grantcodes-toast-container');
    const status = element.shadowRoot.querySelector('.toast-announcer[role="status"]');
    const alert = element.shadowRoot.querySelector('.toast-announcer[role="alert"]');
    assert.ok(status && alert, 'Both regions exist before any toast');

    const saved = document.createElement('grantcodes-toast') as GrantCodesToast;
    saved.title = 'Saved';
    saved.duration = 0;
    saved.textContent = 'Your changes are saved.';
    const failed = document.createElement('grantcodes-toast') as GrantCodesToast;
    failed.variant = 'error';
    failed.duration = 0;
    failed.textContent = 'Upload failed.';
    element.append(saved, failed);
    await saved.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 150));

    assert.strictEqual(status.textContent, 'Saved Your changes are saved.');
    assert.strictEqual(alert.textContent, 'Upload failed.');
    assert.strictEqual(
      saved.shadowRoot?.querySelector('.toast')?.hasAttribute('role'),
      false,
      'A toast in a container must not announce itself as well',
    );
  });

  it('should have slot for toast items', async () => {
    element = await fixture('grantcodes-toast-container');
    const slot = element.shadowRoot.querySelector('slot');
    assert.ok(slot, 'Slot should exist for toast items');
  });

  it('should support all position types', async () => {
    const positions = [
      'top-left',
      'top-center',
      'top-right',
      'bottom-left',
      'bottom-center',
      'bottom-right',
    ];

    for (const position of positions) {
      element = await fixture('grantcodes-toast-container', { position });
      const container = element.shadowRoot.querySelector(`.toast-container--${position}`);
      assert.ok(container, `Container should have ${position} position class`);
      cleanup(element);
    }
  });
});
