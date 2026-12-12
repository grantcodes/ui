// Before @elenajs/ssr, whose own shim would otherwise install a bare HTMLElement.
import './elena-shim.ts';
import { register, ssr } from '@elenajs/ssr';
import { DomUtils, parseDocument } from 'htmlparser2';

// Component classes extend HTMLElement, which @elenajs/ssr shims when it loads, so import them after it.
const components = await Promise.all([
  import('@grantcodes/ui/components/avatar/avatar.component.js').then((m) => m.GrantCodesAvatar),
  import('@grantcodes/ui/components/button/button.component.js').then((m) => m.GrantCodesButton),
  import('@grantcodes/ui/components/card/card.component.js').then((m) => m.GrantCodesCard),
  import('@grantcodes/ui/components/code-preview/code-preview.component.js').then((m) => m.GrantCodesCodePreview),
  import('@grantcodes/ui/components/cta/cta.component.js').then((m) => m.GrantCodesCta),
  import('@grantcodes/ui/components/feature-list/feature-list.component.js').then((m) => m.GrantCodesFeatureList),
  import('@grantcodes/ui/components/icon/icon.component.js').then((m) => m.GrantCodesIcon),
  import('@grantcodes/ui/components/logo-cloud/logo-cloud.component.js').then((m) => m.GrantCodesLogoCloud),
  import('@grantcodes/ui/components/newsletter/newsletter.component.js').then((m) => m.GrantCodesNewsletter),
  import('@grantcodes/ui/components/pagination/pagination.component.js').then((m) => m.GrantCodesPagination),
  import('@grantcodes/ui/components/person/person.component.js').then((m) => m.GrantCodesPerson),
  import('@grantcodes/ui/components/pricing/pricing.component.js').then((m) => m.GrantCodesPricing),
  import('@grantcodes/ui/components/shape/shape.component.js').then((m) => m.GrantCodesShape),
  import('@grantcodes/ui/components/split-bar/split-bar.component.js').then((m) => m.GrantCodesSplitBar),
  import('@grantcodes/ui/components/stats/stats.component.js').then((m) => m.GrantCodesStats),
  import('@grantcodes/ui/components/testimonials/testimonials.component.js').then((m) => m.GrantCodesTestimonials),
]);

register(...components);
const tags = new Set(components.map((component) => component.tagName));

// Bounds the loop if a component renders itself.
const MAX_DEPTH = 8;

type Node = ReturnType<typeof parseDocument>['children'][number];

const isElement = (node: Node): node is Node & { name: string; attribs: Record<string, string> } =>
  'attribs' in node;

const isPending = (node: Node) => isElement(node) && tags.has(node.name) && !('hydrated' in node.attribs);

/**
 * Expands registered Elena primitives in `html` to their rendered markup.
 *
 * `ssr()` does not expand components inside another component's render output (a cta's
 * buttons), so hosts it hydrated are expanded again until nothing is left.
 */
export function renderElena(html: string): string {
  let output = ssr(html);
  for (let depth = 0; depth < MAX_DEPTH; depth++) {
    const doc = parseDocument(output);
    const host = DomUtils.findOne(
      (node) => 'hydrated' in node.attribs && DomUtils.findOne(isPending, node.children) !== null,
      doc.children,
    );
    if (!host) return output;
    const children = parseDocument(ssr(DomUtils.getInnerHTML(host))).children;
    for (const child of children) child.parent = host;
    host.children = children;
    output = DomUtils.getInnerHTML(doc);
  }
  return output;
}

const escapeAttribute = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

/**
 * Builds a tag from props and renders it. Pass body copy as the `text` prop: after hydration the
 * client reads `text` from the attribute, whereas a text child would also pick up the rendered
 * heading and labels.
 */
export function renderTag(tag: string, props: Record<string, unknown>): string {
  let attributes = '';
  for (const [name, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false || value === '') continue;
    if (value === true) {
      attributes += ` ${name}`;
      continue;
    }
    const text = typeof value === 'string' ? value : JSON.stringify(value);
    attributes += ` ${name}="${escapeAttribute(text)}"`;
  }
  return renderElena(`<${tag}${attributes}></${tag}>`);
}
