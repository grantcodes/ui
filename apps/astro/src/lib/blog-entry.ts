import type { CollectionEntry } from 'astro:content'
import type { Mf2Item } from '@grantcodes/astro/post'

/**
 * A blog post as an mf2 h-entry for `Post`. A list card gets the summary and a text-only content,
 * so it shows the summary and a "Read full post" link; a full post leaves content out and renders
 * its Markdown into `EntryContent`'s slot instead.
 */
export function toEntry(entry: CollectionEntry<'blog'>, url: string, { card = false } = {}): Mf2Item {
  const { title, date, description, tags, image } = entry.data
  return {
    type: ['h-entry'],
    properties: {
      name: [title],
      published: [date.toISOString()],
      url: [url],
      category: tags,
      ...(image ? { featured: [image] } : {}),
      ...(card ? { summary: [description], content: [entry.body ?? ''] } : {}),
    },
  }
}
