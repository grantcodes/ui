import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html, nothing } from 'lit';
import type { GrantCodesPerson } from './person.component.js';
import './person.js';

const { events, args, argTypes } = getStorybookHelpers('grantcodes-person');

type StoryArgs = Partial<GrantCodesPerson>;

const meta = {
  title: 'Components/Person',
  component: 'grantcodes-person',
  args: {
    ...args,
    name: 'Tommy Tobasco',
    job: 'Designer',
    company: 'GrantCodes',
    avatar: 'https://placehold.co/160x160',
    size: 'small',
  },
  argTypes,
  render: (props: StoryArgs) => html`
    <grantcodes-person
      name=${props.name || nothing}
      job=${props.job || nothing}
      company=${props.company || nothing}
      description=${props.description || nothing}
      avatar=${props.avatar || nothing}
      size=${props.size || nothing}
    ></grantcodes-person>
  `,
  parameters: { actions: { handles: events } },
};

export default meta;

export const Default = {};

export const Initials = {
  args: {
    avatar: undefined,
  },
};

export const WithDescription = {
  args: {
    name: 'Sam Torres',
    job: 'CTO',
    company: 'Flowbase',
    avatar: 'https://i.pravatar.cc/80?img=12',
    size: 'medium',
    description: 'Writes about engineering culture, distributed teams, and systems thinking.',
  },
};
