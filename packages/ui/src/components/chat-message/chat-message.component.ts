import { type ElenaPropObject, html } from '@elenajs/core';
import { Elena } from '../../lib/elena.js';
import { type Activity, groupActivity } from '../../chat/activity.js';
import { type ChatMessage, type ChatPart, messageText } from '../../chat/types.js';
import { type ChildSpec, syncChildren } from '../../lib/sync-children.js';
import type { GrantCodesChatMarkdown } from '../chat-markdown/chat-markdown.component.js';
import type { GrantCodesChatReasoning } from '../chat-reasoning/chat-reasoning.component.js';
import type { GrantCodesChatTool } from '../chat-tool/chat-tool.component.js';
import '../chat-markdown/chat-markdown.js';
import '../chat-reasoning/chat-reasoning.js';
import '../chat-tool/chat-tool.js';

/**
 * Optional override for one part; return `undefined` to use the default rendering. Called on
 * every update: return the same node to keep its state.
 */
export type PartRenderer = (part: ChatPart, message: ChatMessage) => Node | undefined;

const STOPPED: Record<string, string> = {
  cancelled: 'Stopped',
  length: 'Cut off: the reply was too long',
  other: 'The reply ended early',
};

function statusNote(status: ChatMessage['status']): string {
  if (status.type !== 'incomplete') return '';
  if (status.reason === 'error') return status.error || 'The reply failed';
  return STOPPED[status.reason] ?? '';
}

function element<T extends HTMLElement>(tag: string, className = ''): T {
  const node = document.createElement(tag) as T;
  if (className) node.className = className;
  return node;
}

const link = (key: string, href: string, text: string): ChildSpec => ({
  key,
  create: () => Object.assign(element<HTMLAnchorElement>('a'), { rel: 'noopener', target: '_blank' }),
  update: (node) => {
    if (!(node instanceof HTMLAnchorElement)) return;
    node.href = href;
    node.textContent = text;
  },
});

const tool = (part: Extract<ChatPart, { type: 'tool' }>): ChildSpec => ({
  key: `tool:${part.toolCallId}`,
  create: () => element('grantcodes-chat-tool'),
  update: (node) => {
    (node as GrantCodesChatTool).tool = part;
  },
});

/**
 * One chat message. Assistant replies render Markdown, a collapsed activity block for reasoning
 * and tool calls, and a status note when the reply did not finish.
 *
 * @displayName Chat message
 * @status beta
 * @cssprop [--g-chat-message-assistant-background=var(--g-color-background-subtle)] - Background of assistant replies.
 */
export class GrantCodesChatMessage extends Elena(HTMLElement) {
  static tagName = 'grantcodes-chat-message';
  static props: (string | ElenaPropObject)[] = [{ name: 'message', reflect: false }, 'assistant'];

  /**
   * The message to render.
   * @property
   */
  message: ChatMessage | null = null;

  /**
   * Accessible name of assistant replies.
   * @property
   */
  assistant = 'Assistant';

  /** Custom rendering for parts, e.g. `data` parts. Set it before `message`. */
  renderPart: PartRenderer | undefined;

  /** @internal Part nodes by key. */
  _parts = new Map<string, Node>();

  updated() {
    super.updated();
    const message = this.message;
    this.dataset.role = message?.role ?? '';
    const article = this.querySelector(':scope > article');
    const typing = this.querySelector<HTMLElement>(':scope > article > .typing');
    const note = this.querySelector<HTMLElement>(':scope > article > .state');
    if (!article || !typing || !note) return;
    const waiting = message?.role === 'assistant' && message.status.type === 'running' && message.parts.length === 0;
    typing.hidden = !waiting;
    note.hidden = !note.textContent;
    syncChildren(article, this._parts, message ? this._specs(message) : [], note);
  }

  /** @internal */
  _specs(message: ChatMessage): ChildSpec[] {
    if (message.role === 'user') {
      return [
        {
          key: 'user',
          create: () => element('div', 'text'),
          update: (node) => {
            node.textContent = messageText(message);
          },
        },
      ];
    }
    const custom = (part: ChatPart) => this.renderPart?.(part, message);
    return groupActivity(message.parts, (part) => Boolean(custom(part))).flatMap((group, index) =>
      'kind' in group ? [this._activity(group, index)] : this._part(group, index, custom(group)),
    );
  }

  /** @internal */
  _part(part: ChatPart, index: number, custom: Node | undefined): ChildSpec[] {
    if (custom) return [{ key: `custom:${index}`, create: () => custom, matches: (node) => node === custom }];
    switch (part.type) {
      case 'text':
        return [
          {
            key: `text:${part.id}`,
            create: () => element('grantcodes-chat-markdown'),
            update: (node) => {
              const markdown = node as GrantCodesChatMarkdown;
              markdown.text = part.text;
              markdown.streaming = Boolean(part.streaming);
            },
          },
        ];
      case 'reasoning':
        return [
          {
            key: `reasoning:${part.id}`,
            create: () => element('grantcodes-chat-reasoning'),
            update: (node) => {
              const reasoning = node as GrantCodesChatReasoning;
              reasoning.text = part.text;
              reasoning.streaming = Boolean(part.streaming);
            },
          },
        ];
      case 'tool':
        return [tool(part)];
      case 'file':
        return [link(`file:${index}`, part.url, part.filename || part.url)];
      case 'source':
        return [link(`source:${index}`, part.url, part.title || part.url)];
      default:
        return [];
    }
  }

  /** @internal One Reasoning block (its passages joined) and one row of tool chips. */
  _activity(activity: Activity, index: number): ChildSpec {
    const text = activity.reasoning
      .map((part) => part.text.trim())
      .filter(Boolean)
      .join('\n\n');
    const streaming = activity.reasoning.some((part) => part.streaming);
    const children = new Map<string, Node>();
    return {
      key: `activity:${index}`,
      create: () => {
        const node = element('div', 'activity');
        activityChildren.set(node, children);
        return node;
      },
      update: (node) => {
        const cache = activityChildren.get(node) ?? children;
        const specs: ChildSpec[] = [];
        if (activity.reasoning.length) {
          specs.push({
            key: 'reasoning',
            create: () => element('grantcodes-chat-reasoning'),
            update: (reasoning) => {
              (reasoning as GrantCodesChatReasoning).text = text;
              (reasoning as GrantCodesChatReasoning).streaming = streaming;
            },
          });
        }
        if (activity.tools.length) {
          const tools = new Map<string, Node>();
          specs.push({
            key: 'tools',
            create: () => {
              const row = element('div', 'tools');
              activityChildren.set(row, tools);
              return row;
            },
            update: (row) => syncChildren(row, activityChildren.get(row) ?? tools, activity.tools.map(tool)),
          });
        }
        syncChildren(node, cache, specs);
      },
    };
  }

  // Not @internal: the Elena MCP calls a component a primitive only when render() is in the manifest.
  // Flat: the parts are kept in the article by updated(), so streaming never resets them.
  render() {
    const message = this.message;
    const author = message?.role === 'user' ? 'You' : this.assistant;
    const busy = message?.status.type === 'running' ? 'true' : 'false';
    const note = message?.role === 'assistant' ? statusNote(message.status) : '';
    return html`<article aria-label="${author}" aria-busy="${busy}"><span class="author">${author}</span><div class="typing" role="img" aria-label="${`${author} is replying`}"><span></span><span></span><span></span></div><p class="state">${note}</p></article>`;
  }
}

/** Child caches of the activity blocks and tool rows a message created. */
const activityChildren = new WeakMap<Node, Map<string, Node>>();
