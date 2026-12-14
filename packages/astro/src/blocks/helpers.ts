// Shared by the Astro blocks and their Sveltia CMS previews, so both write the same markup.
import * as icons from '@grantcodes/ui/icons'

/** Astro escapes text, not script URLs, so drop them before they reach an href. */
export const safeHref = (href: string) => (/^\s*(javascript|data|vbscript):/i.test(href) ? '#' : href)

/** The SVG for a Lucide icon name in kebab case, such as `shield-check`. */
export function iconSvg(name?: string) {
  if (!name) return undefined
  const key = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
  const svg = (icons as Record<string, unknown>)[key]
  return typeof svg === 'string' ? svg : undefined
}
