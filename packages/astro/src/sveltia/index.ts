import type { UiThemeName } from '../themes.ts'
import { createPagePreview } from './page.ts'
import type { BlockPreview, Html } from './templates.ts'

export type { Block, BlockPreview, Html, PreviewContext } from './templates.ts'
export { blockPreviews } from './templates.ts'
export { createPagePreview } from './page.ts'

/** Just the parts of the Sveltia CMS object this uses. */
export interface SveltiaCms {
  registerPreviewTemplate(name: string, component: unknown): void
  registerPreviewStyle(style: string, options?: { raw?: boolean }): void
}

export interface BlockPreviewOptions {
  /** The collection whose entries hold blocks. */
  collection?: string
  /** The entry field that holds the blocks. */
  field?: string
  /** UI theme to style the preview with. */
  theme?: UiThemeName
  /** The preview's `color-scheme`. */
  colorScheme?: 'light' | 'dark' | 'light dark'
  /** Previews to add or replace, by block type, e.g. for a site's own blocks. */
  blocks?: Record<string, BlockPreview>
}

const isHtml = (value: unknown): value is Html => typeof value === 'function'
const isMarked = (value: unknown): value is { parse(source: string): string } =>
  (typeof value === 'object' || typeof value === 'function') && value !== null && 'parse' in value && typeof value.parse === 'function'

// Inlined so the strings can be injected into the sandboxed preview iframe.
const themes: Record<UiThemeName, () => Promise<{ default: string }>> = {
  grantcodes: () => import('@grantcodes/ui/styles/themes/grantcodes.css?inline'),
  grantina: () => import('@grantcodes/ui/styles/themes/grantina.css?inline'),
  todomap: () => import('@grantcodes/ui/styles/themes/todomap.css?inline'),
  wireframe: () => import('@grantcodes/ui/styles/themes/wireframe.css?inline'),
}

/**
 * Styles Sveltia's preview pane with the site's theme and components, and previews `collection`
 * entries as the BlockRenderer renders them. Call it before `CMS.init()`.
 *
 * ```js
 * import CMS from '@sveltia/cms'
 * import { registerBlockPreviews } from '@grantcodes/astro/sveltia'
 *
 * await registerBlockPreviews(CMS, { theme: 'grantcodes' })
 * CMS.init()
 * ```
 */
export async function registerBlockPreviews(cms: SveltiaCms, options: BlockPreviewOptions = {}) {
  const { collection = 'pages', field = 'blocks', theme = 'grantcodes', colorScheme = 'light dark', blocks } = options
  // Sveltia puts its HTM tag, bound to its React h, and marked on the window.
  const scope: object = globalThis
  const html = 'html' in scope ? scope.html : undefined
  const marked = 'marked' in scope ? scope.marked : undefined
  if (!isHtml(html) || !isMarked(marked)) throw new Error('registerBlockPreviews: load @sveltia/cms before calling it')

  cms.registerPreviewTemplate(collection, createPagePreview({ html, markdown: (source) => marked.parse(source), blocks, field }))

  const styles = await Promise.all([
    themes[theme](),
    import('@grantcodes/ui/styles/all.css?inline'),
    import('../blocks/blocks.css?inline'),
    import('./preview.css?inline'),
  ])
  cms.registerPreviewStyle(`:root { color-scheme: ${colorScheme}; }`, { raw: true })
  for (const style of styles) cms.registerPreviewStyle(style.default, { raw: true })
}
