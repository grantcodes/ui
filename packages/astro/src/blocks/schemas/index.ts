import { z } from 'astro:content';

const baseBlockFields = z.object({
  id: z.string().optional(),
});

// Shared by section blocks; omitted values fall back to each component's default.
const sectionFields = {
  align: z.enum(['start', 'center']).optional(),
  variant: z.enum(['page', 'raised', 'brand']).optional(),
};

export const heroBlock = baseBlockFields.extend({
  type: z.literal('hero'),
  title: z.string(),
  subtitle: z.string().optional(),
  image: z.string().optional(),
  button: z.string().optional(),
  href: z.string().optional(),
  size: z.enum(['sm', 'md', 'lg']).default('md'),
  align: z.enum(['start', 'center']).optional(),
  variant: z.enum(['brand', 'plain']).optional(),
  shape: z
    .object({
      corner: z.enum(['top-right', 'top-left', 'bottom-right', 'bottom-left']).optional(),
      seed: z.number().int().nonnegative().optional(),
      animated: z.boolean().optional(),
    })
    .optional(),
});

export const textBlock = baseBlockFields.extend({
  type: z.literal('text'),
  content: z.string(),
});

export const galleryBlock = baseBlockFields.extend({
  type: z.literal('gallery'),
  images: z
    .array(
      z.object({
        src: z.string(),
        alt: z.string().optional(),
        caption: z.string().optional(),
      }),
    )
    .default([]),
  filmstrip: z.boolean().default(false),
});

export const accordionItem = z
  .object({
    title: z.string(),
    content: z.string().optional(),
    htmlContent: z.string().optional(),
  })
  .superRefine((item, ctx) => {
    if (item.content === undefined && item.htmlContent === undefined) {
      ctx.addIssue({
        code: 'custom',
        message: 'Accordion item requires content or htmlContent',
      });
    }
  });

export const accordionBlock = baseBlockFields.extend({
  type: z.literal('accordion'),
  items: z.array(accordionItem).default([]),
});

export const cardItem = z.object({
  title: z.string(),
  description: z.string().optional(),
  image: z.string().optional(),
  href: z.string().optional(),
});

export const cardsBlock = baseBlockFields.extend({
  type: z.literal('cards'),
  cards: z.array(cardItem).default([]),
});

// --- New blocks ---

export const ctaBlock = baseBlockFields.extend({
  type: z.literal('cta'),
  heading: z.string(),
  text: z.string().optional(),
  actions: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  align: sectionFields.align,
  variant: sectionFields.variant,
});

const featureItem = z.object({
  title: z.string(),
  description: z.string().optional(),
  icon: z.string().optional(),
  href: z.string().optional(),
});

export const featureListBlock = baseBlockFields.extend({
  type: z.literal('feature-list'),
  heading: z.string().optional(),
  subtitle: z.string().optional(),
  items: z.array(featureItem).default([]),
  columns: z.number().int().min(1).max(4).default(3),
  ...sectionFields,
});

const statItem = z.object({
  label: z.string(),
  value: z.string(),
  context: z.string().optional(),
});

export const statsBlock = baseBlockFields.extend({
  type: z.literal('stats'),
  heading: z.string().optional(),
  items: z.array(statItem).default([]),
  columns: z.number().int().min(1).max(6).default(4),
  ...sectionFields,
});

const logoItem = z.object({
  name: z.string(),
  src: z.string(),
  alt: z.string().optional(),
  href: z.string().optional(),
});

export const logoCloudBlock = baseBlockFields.extend({
  type: z.literal('logo-cloud'),
  heading: z.string().optional(),
  logos: z.array(logoItem).default([]),
  ...sectionFields,
});

const testimonialItem = z.object({
  quote: z.string(),
  name: z.string(),
  role: z.string().optional(),
  company: z.string().optional(),
  avatar: z.string().optional(),
});

export const testimonialsBlock = baseBlockFields.extend({
  type: z.literal('testimonials'),
  heading: z.string().optional(),
  items: z.array(testimonialItem).default([]),
  layout: z.enum(['cards', 'list']).default('cards'),
  ...sectionFields,
});

const pricingFeature = z.object({
  text: z.string(),
  included: z.boolean().default(true),
});

const pricingTier = z.object({
  name: z.string(),
  price: z.string(),
  period: z.string().optional(),
  description: z.string().optional(),
  features: z.array(pricingFeature).default([]),
  cta: z.object({ label: z.string(), href: z.string() }),
  highlighted: z.boolean().default(false),
});

export const pricingBlock = baseBlockFields.extend({
  type: z.literal('pricing'),
  heading: z.string().optional(),
  subtitle: z.string().optional(),
  tiers: z.array(pricingTier).default([]),
  ...sectionFields,
});

export const newsletterBlock = baseBlockFields.extend({
  type: z.literal('newsletter'),
  heading: z.string(),
  text: z.string().optional(),
  action: z.string(),
  method: z.enum(['get', 'post']).default('post'),
  placeholder: z.string().default('Your email address'),
  button: z.string().default('Subscribe'),
  disclaimer: z.string().optional(),
  ...sectionFields,
});

export const mediaTextBlock = baseBlockFields.extend({
  type: z.literal('media-text'),
  title: z.string(),
  text: z.string(),
  media: z.object({
    src: z.string(),
    alt: z.string().optional(),
    kind: z.enum(['image', 'video']).default('image'),
  }),
  reverse: z.boolean().default(false),
  cta: z.object({ label: z.string(), href: z.string() }).optional(),
  variant: sectionFields.variant,
});

export const mapBlock = baseBlockFields.extend({
  type: z.literal('map'),
  lat: z.union([z.number(), z.string()]),
  lng: z.union([z.number(), z.string()]),
  zoom: z.number().int().min(1).max(18).default(14),
  label: z.string().optional(),
  directionsUrl: z.string().optional(),
  height: z.string().optional(),
});

export const countdownBlock = baseBlockFields.extend({
  type: z.literal('countdown'),
  target: z.string(),
  daysLabel: z.string().default('days'),
  hoursLabel: z.string().default('hours'),
  minutesLabel: z.string().default('minutes'),
  secondsLabel: z.string().default('seconds'),
  pastMessage: z.string().default('The event has started!'),
  showSeconds: z.boolean().default(false),
});

export const blockSchema = z.discriminatedUnion('type', [
  heroBlock,
  textBlock,
  galleryBlock,
  accordionBlock,
  cardsBlock,
  ctaBlock,
  featureListBlock,
  statsBlock,
  logoCloudBlock,
  testimonialsBlock,
  pricingBlock,
  newsletterBlock,
  mediaTextBlock,
  mapBlock,
  countdownBlock,
]);
