import { Bookmark, CalendarCheck, Heart, Quote, Repeat2, Reply } from 'lucide-static';
import type { Mf2Context } from '../../mf2.js';

/** SVG strings for each context band, shared by grantcodes-post and the Astro Post renderer. */
export const contextIcons: Record<Mf2Context['type'], string> = {
  reply: Reply,
  rsvp: CalendarCheck,
  like: Heart,
  repost: Repeat2,
  bookmark: Bookmark,
  quotation: Quote,
};
