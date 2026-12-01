import DOMPurify from 'dompurify';
import { marked } from 'marked';
import remend from 'remend';

/** Text-oriented allowlist: no images, iframes, styles or event handlers. */
const SANITIZE = {
  ALLOWED_TAGS: [
    'p',
    'br',
    'strong',
    'em',
    'del',
    'a',
    'ul',
    'ol',
    'li',
    'code',
    'pre',
    'blockquote',
    'table',
    'thead',
    'tbody',
    'tr',
    'th',
    'td',
    'hr',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
  ],
  ALLOWED_ATTR: ['href', 'title'],
  ALLOW_UNKNOWN_PROTOCOLS: false,
};

/** Split Markdown into top-level blocks (raw source of each `marked` token). */
export function markdownBlocks(source: string): string[] {
  return marked
    .lexer(source, { gfm: true })
    .map((token) => token.raw)
    .filter((raw) => raw.trim() !== '');
}

export function renderBlock(source: string): string {
  return DOMPurify.sanitize(
    marked.parse(source, { gfm: true, breaks: true, async: false }),
    SANITIZE,
  );
}

/**
 * Renders streamed Markdown block by block: finished blocks are rendered once and cached;
 * the last block of a streaming text is repaired with `remend` and re-rendered each time.
 */
export class StreamingMarkdown {
  private cache = new Map<string, string>();

  render(source: string, streaming: boolean): string[] {
    const blocks = markdownBlocks(source);
    const used = new Set<string>();
    const html = blocks.map((block, index) => {
      if (streaming && index === blocks.length - 1) return renderBlock(remend(block));
      used.add(block);
      const cached = this.cache.get(block);
      if (cached !== undefined) return cached;
      const rendered = renderBlock(block);
      this.cache.set(block, rendered);
      return rendered;
    });
    for (const key of this.cache.keys()) if (!used.has(key)) this.cache.delete(key);
    return html;
  }
}
