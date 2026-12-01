import { applyChatEvent, assistantMessage } from './reducer.js';
import { type ChatMessage, type ChatState, type ChatTransport, userMessage } from './types.js';

const isBusy = (state: ChatState) => state === 'submitted' || state === 'streaming';

/** Delays before quietly resending after a network failure, while nothing had arrived yet. */
const NETWORK_RETRIES = [1000, 3000];

/** `fetch` and stream reads reject with a TypeError when the network fails. */
const isNetworkError = (error: unknown): boolean => error instanceof TypeError;

function errorText(error: unknown): string {
  if (isNetworkError(error))
    return 'The connection dropped before the reply finished. Retry to send it again.';
  return error instanceof Error ? error.message : 'The reply failed';
}

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Stopped', 'AbortError'));
      },
      { once: true },
    );
  });

/**
 * Owns one conversation: sends through a `ChatTransport`, applies its events, and handles
 * stop, retry and loading history. Emits `change` at most once per animation frame.
 */
export class ChatController extends EventTarget {
  messages: ChatMessage[] = [];
  state: ChatState = 'idle';
  threadId: string | undefined;
  private requestId = 0;
  private abort: AbortController | null = null;
  private frame = 0;
  private readonly transport: ChatTransport;

  constructor(transport: ChatTransport, options: { threadId?: string } = {}) {
    super();
    this.transport = transport;
    this.threadId = options.threadId;
  }

  get busy(): boolean {
    return isBusy(this.state);
  }

  async send(text: string): Promise<void> {
    if (this.busy || !text.trim()) return;
    const message = userMessage(text.trim());
    this.messages = [...this.messages, message];
    await this.request(message, 'submit');
  }

  /** Resend the last user turn, replacing its failed or stopped reply. */
  async retry(): Promise<void> {
    if (this.busy) return;
    const lastUser = this.messages.map((message) => message.role).lastIndexOf('user');
    if (lastUser < 0) return;
    this.messages = this.messages.slice(0, lastUser + 1);
    await this.request(this.messages[lastUser], 'retry');
  }

  stop(): void {
    this.abort?.abort();
  }

  /** Replace the conversation with a stored thread's history. */
  async load(threadId: string): Promise<void> {
    this.stop();
    const id = ++this.requestId;
    this.threadId = threadId;
    this.messages = [];
    this.state = 'idle';
    this.emit(true);
    if (!this.transport.load) return;
    this.abort = new AbortController();
    try {
      const messages = await this.transport.load(threadId, this.abort.signal);
      if (id !== this.requestId) return;
      this.messages = messages;
      this.state = messages.length ? 'ready' : 'idle';
    } catch {
      if (id !== this.requestId) return;
      this.state = 'error';
    } finally {
      if (id === this.requestId) {
        this.abort = null;
        this.emit(true);
      }
    }
  }

  /** Start an empty conversation (a new thread id when the transport stores threads). */
  clear(threadId?: string): void {
    this.stop();
    this.requestId++;
    this.threadId = threadId;
    this.messages = [];
    this.state = 'idle';
    this.emit(true);
  }

  disconnect(): void {
    this.stop();
  }

  /**
   * Apply one reply's events; false when a newer request took over. A dropped connection before
   * anything arrived (e.g. ERR_NETWORK_CHANGED) is resent quietly; once the reply has started,
   * resending could repeat the agent's work, so that Retry stays manual.
   */
  private async stream(
    id: number,
    message: ChatMessage,
    trigger: 'submit' | 'retry',
    signal: AbortSignal,
    update: (change: (reply: ChatMessage) => ChatMessage) => void,
  ): Promise<boolean> {
    let received = false;
    for (let attempt = 0; ; attempt++) {
      try {
        const events = this.transport.send(
          { threadId: this.threadId, message, messages: this.messages.slice(0, -1), trigger },
          signal,
        );
        for await (const event of events) {
          if (id !== this.requestId) return false;
          received = true;
          // A server message id would break our reply lookup; keep ours.
          if (event.type !== 'start') update((reply) => applyChatEvent(reply, event));
          this.state = 'streaming';
          this.emit();
        }
        return id === this.requestId;
      } catch (error) {
        if (
          received ||
          signal.aborted ||
          !isNetworkError(error) ||
          attempt >= NETWORK_RETRIES.length
        )
          throw error;
        await wait(NETWORK_RETRIES[attempt], signal);
        if (id !== this.requestId) return false;
      }
    }
  }

  private async request(message: ChatMessage, trigger: 'submit' | 'retry'): Promise<void> {
    const id = ++this.requestId;
    const abort = new AbortController();
    this.abort = abort;
    const replyId = `${message.id}:reply`;
    this.messages = [...this.messages, assistantMessage(replyId)];
    this.state = 'submitted';
    this.emit(true);

    const update = (change: (reply: ChatMessage) => ChatMessage) => {
      this.messages = this.messages.map((item) => (item.id === replyId ? change(item) : item));
    };
    try {
      if (!(await this.stream(id, message, trigger, abort.signal, update))) return;
      if (abort.signal.aborted) throw new DOMException('Stopped', 'AbortError');
      const reply = this.messages.find((item) => item.id === replyId);
      if (reply?.status.type === 'running')
        update((current) => applyChatEvent(current, { type: 'finish' }));
      this.state = reply?.status.type === 'incomplete' ? 'error' : 'ready';
    } catch (error) {
      if (id !== this.requestId) return;
      if (abort.signal.aborted) {
        const reply = this.messages.find((item) => item.id === replyId);
        if (reply && reply.parts.length === 0)
          this.messages = this.messages.filter((item) => item.id !== replyId);
        else
          update((current) => ({
            ...applyChatEvent(current, { type: 'finish' }),
            status: { type: 'incomplete', reason: 'cancelled' },
          }));
        this.state = 'stopped';
      } else {
        update((current) =>
          applyChatEvent(current, { type: 'error', errorText: errorText(error) }),
        );
        this.state = 'error';
      }
    } finally {
      if (id === this.requestId) {
        this.abort = null;
        this.emit(true);
      }
    }
  }

  private emit(now = false): void {
    if (now || typeof requestAnimationFrame !== 'function') {
      if (this.frame && typeof cancelAnimationFrame === 'function')
        cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.dispatchEvent(new Event('change'));
      return;
    }
    this.frame ||= requestAnimationFrame(() => {
      this.frame = 0;
      this.dispatchEvent(new Event('change'));
    });
  }
}
