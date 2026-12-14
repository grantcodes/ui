import { type Block, type BlockPreview, blockPreviews, type Html, unknownBlock } from './templates.ts'

export interface PagePreviewOptions {
  html: Html
  markdown: (source: string) => string
  /** Previews to add or replace, by block type. */
  blocks?: Record<string, BlockPreview>
  /** The entry field that holds the blocks. */
  field?: string
}

/** Just enough of Sveltia's Immutable entry for the preview. */
interface Entry {
  getIn(path: string[]): { toJS?: () => unknown } | unknown
}

/**
 * The page preview component: each block in order, written as the Astro BlockRenderer writes it.
 * Like the live page, it shows no page title.
 */
export function createPagePreview({ html, markdown, blocks = {}, field = 'blocks' }: PagePreviewOptions) {
  const previews = { ...blockPreviews, ...blocks }
  return function PagePreview({ entry }: { entry: Entry }) {
    const value = entry.getIn(['data', field])
    const data = value && typeof value === 'object' && 'toJS' in value && typeof value.toJS === 'function' ? value.toJS() : value
    const list = Array.isArray(data) ? (data as Block[]) : []
    if (!list.length) return html`<p className="sveltia-unknown-block">Add a block to see it here.</p>`
    return html`${list.map((block, index) => {
      const preview = previews[String(block?.type)] ?? unknownBlock
      return preview(block ?? {}, { html, markdown, path: `${field}.${index}` })
    })}`
  }
}
