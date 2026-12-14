import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { GrantCodesAvatar } from './avatar.component.js';
import './avatar.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-avatar');

type StoryArgs = Partial<GrantCodesAvatar>;

const meta = {
  title: 'Components/Avatar',
  component: 'grantcodes-avatar',
  args: {
    ...args,
    src: 'https://placehold.co/160x160',
    name: 'Tommy Tobasco',
    alt: 'Tommy Tomasco Avatar',
    initials: '2T',
  },
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-avatar
      src=${props.src || nothing}
      name=${props.name || nothing}
      alt=${props.alt || nothing}
      initials=${props.initials || nothing}
      size=${props.size || nothing}
    ></grantcodes-avatar>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

/** Returns the avatar's parts and whether its src loads (background images fire no events). */
async function avatarParts(canvasElement: HTMLElement, src: string) {
  const avatar = canvasElement.querySelector<GrantCodesAvatar>('grantcodes-avatar')!;
  await waitFor(() => expect(avatar.querySelector('.initials')).not.toBeNull());
  const probe = new Image();
  probe.src = src;
  const loaded = await probe.decode().then(
    () => true,
    () => false,
  );
  return {
    avatar,
    image: avatar.querySelector<HTMLElement>('.image')!,
    loaded,
    initials: avatar.querySelector('.initials'),
  };
}

export const Avatar = {
  args: {
    // Inline image so the story loads offline.
    src: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="#3b82f6"/></svg>')}`,
  },
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: { src: string } }) => {
    const { avatar, image, loaded } = await avatarParts(canvasElement, args.src);
    await expect(loaded).toBe(true);
    await expect(image).toBeVisible();
    await expect(getComputedStyle(image).backgroundImage).toContain('data:image/svg+xml');
    await expect(avatar._internals?.role).toBe('img');
    await expect(avatar._internals?.ariaLabel).toBe('Tommy Tomasco Avatar');
  },
};

/** A src that fails to load (e.g. a deleted profile picture) shows the initials instead. */
export const BrokenImage = {
  args: {
    src: '/missing-avatar.jpg',
  },
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: { src: string } }) => {
    const { avatar, image, loaded, initials } = await avatarParts(canvasElement, args.src);
    await expect(loaded).toBe(false);
    // A failed background image paints nothing; the layer itself must stay see-through.
    await expect(getComputedStyle(image).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(initials).toBeVisible();
    await expect(initials).toHaveTextContent('2T');
    await expect(avatar._internals?.ariaLabel).toBe('Tommy Tomasco Avatar');
  },
};

export const Initials = {
  args: {
    src: undefined,
  },
};

/** Initials scale with the avatar, so two wide letters stay on one line inside the circle. */
export const InitialsSizes = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      ${['small', 'medium', 'large'].map(
        (size) => html`<grantcodes-avatar size=${size} name="Matthias Ott"></grantcodes-avatar>
          <grantcodes-avatar size=${size} name="Max Wide"></grantcodes-avatar>`,
      )}
    </div>
  `,
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const avatars = [...canvasElement.querySelectorAll<HTMLElement>('grantcodes-avatar')];
    for (const avatar of avatars) {
      await waitFor(() => expect(avatar.querySelector('.initials')).not.toBeNull());
      const initials = avatar.querySelector<HTMLElement>('.initials')!;
      const box = avatar.getBoundingClientRect();
      const text = initials.getBoundingClientRect();
      await expect(text.width).toBeLessThanOrEqual(box.width);
      await expect(text.height).toBeLessThan(box.height);
    }
  },
};
