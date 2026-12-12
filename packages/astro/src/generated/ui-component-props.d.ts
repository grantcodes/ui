// -------------------------------------------------------------------------
// Auto-generated from packages/ui/custom-elements.json
// Do not edit by hand. Regenerate with:
//   pnpm --filter @grantcodes/astro exec tsx scripts/generate-astro-typings-from-cem.ts
// -------------------------------------------------------------------------

// No top-level imports — this file must be fully self-contained so TypeScript
// can resolve it regardless of module-resolution mode.

// Astro's JSX type system checks framework-component props against an
// intersection of the component's own type AND JSX.IntrinsicAttributes.
// IntrinsicAttributes is very narrow by default, so valid Lit-element
// props (disabled, previousHref, ...) would fail the intersection.
// We augment IntrinsicAttributes with every known component prop so the
// intersection succeeds. Each prop is optional, so HTML elements that
// do not support a given prop are unaffected (their own type does not
// include it and IntrinsicAttributes is additive).
declare namespace astroHTML.JSX {
  interface IntrinsicAttributes {
    action?: string;
    actions?: unknown[];
    align?: 'start' | 'center';
    alt?: string;
    animated?: boolean;
    "assistant-name"?: string;
    assistantName?: string;
    atLatest?: boolean;
    avatar?: string;
    block?: boolean;
    busy?: boolean;
    "button-label"?: string;
    buttonLabel?: string;
    center?: boolean;
    class?: string;
    collapsible?: boolean;
    color?: 'default' | 'primary' | 'secondary' | 'neutral' | 'danger' | 'inherit';
    columns?: number;
    command?: string;
    commandfor?: string;
    company?: string;
    controlled?: boolean;
    controls?: string;
    "cooperative-gestures"?: boolean;
    cooperativeGestures?: boolean;
    corner?: unknown;
    current?: string;
    "days-label"?: string;
    describedby?: string;
    "directions-url"?: string;
    disabled?: boolean;
    disclaimer?: string;
    dismissible?: boolean;
    download?: boolean;
    duration?: number;
    expanded?: '' | 'true' | 'false' | boolean;
    flat?: boolean;
    for?: string;
    form?: string;
    fullscreen?: boolean;
    haspopup?: string;
    heading?: string;
    height?: string;
    hidden?: boolean | string;
    "hours-label"?: string;
    href?: string | unknown;
    icon?: string;
    id?: string;
    initials?: string;
    items?: string;
    kind?: 'description' | 'label';
    label?: string;
    lang?: string;
    language?: string;
    lat?: string;
    layout?: string;
    level?: number;
    lng?: string;
    logos?: string;
    message?: unknown;
    messages?: unknown[];
    method?: 'get' | 'post';
    "minutes-label"?: string;
    name?: string;
    "next-href"?: string;
    nextHref?: string;
    nopad?: boolean;
    open?: boolean;
    orientation?: 'horizontal' | 'vertical';
    page?: number;
    pages?: number;
    "past-message"?: string;
    placeholder?: string;
    placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
    plain?: boolean;
    popovertarget?: string;
    popovertargetaction?: string;
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
    pressed?: '' | 'true' | 'false' | 'mixed';
    "previous-href"?: string;
    previousHref?: string;
    rel?: string;
    renderPart?: unknown;
    reverse?: boolean;
    role?: string;
    round?: boolean;
    "seconds-label"?: string;
    seed?: number | unknown;
    segments?: unknown[];
    selected?: string | number;
    "show-seconds"?: boolean;
    size?: string | 'sm' | 'md' | 'lg';
    slot?: string;
    src?: string;
    state?: unknown;
    sticky?: boolean;
    streaming?: boolean;
    style?: string | Record<string, unknown>;
    subtitle?: string;
    tabindex?: number | string;
    target?: string;
    text?: string;
    theme?: string;
    threads?: unknown[];
    tiers?: string;
    title?: string;
    tool?: unknown;
    transparent?: boolean;
    type?: 'button' | 'submit' | 'reset' | string;
    value?: string;
    variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'joined' | 'spaced' | 'solid' | 'outline' | 'ghost' | 'page' | 'raised' | 'brand' | 'default' | 'filmstrip' | 'plain' | string | unknown;
    width?: '' | 'wide' | 'full' | 'prose' | 'viewport';
    zoom?: number;
  }
}

// -------------------------------------------------------------------------
// Component type declarations
// -------------------------------------------------------------------------

declare module "@grantcodes/ui/components/accordion/index.js" {

  export interface AccordionProps {
    [key: string]: unknown;
  }

  export function GrantCodesAccordion(props: AccordionProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesAccordion };
}

declare module "@grantcodes/ui/components/app-bar/index.js" {

  export interface AppBarProps {
    color?: 'default' | 'primary';
    sticky?: boolean;
    transparent?: boolean;
  }

  export function GrantCodesAppBar(props: AppBarProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesAppBar };
}

declare module "@grantcodes/ui/components/avatar/index.js" {

  export interface AvatarProps {
    alt?: string;
    initials?: string;
    name?: string;
    size?: string;
    src?: string;
  }

  export function GrantCodesAvatar(props: AvatarProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesAvatar };
}

declare module "@grantcodes/ui/components/badge/index.js" {

  export interface BadgeProps {
    size?: 'sm' | 'md';
    variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  }

  export function GrantCodesBadge(props: BadgeProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesBadge };
}

declare module "@grantcodes/ui/components/blob/index.js" {

  export interface BlobProps {
    animated?: boolean;
    seed?: number;
  }

  export function GrantCodesBlob(props: BlobProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesBlob };
}

declare module "@grantcodes/ui/components/breadcrumb/index.js" {

  export interface BreadcrumbProps {
    [key: string]: unknown;
  }

  export function GrantCodesBreadcrumb(props: BreadcrumbProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesBreadcrumb };
}

declare module "@grantcodes/ui/components/button-group/index.js" {

  export interface ButtonGroupProps {
    orientation?: 'horizontal' | 'vertical';
    variant?: 'joined' | 'spaced';
  }

  export function GrantCodesButtonGroup(props: ButtonGroupProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesButtonGroup };
}

declare module "@grantcodes/ui/components/button/index.js" {

  export interface ButtonProps {
    block?: boolean;
    color?: 'primary' | 'secondary' | 'neutral' | 'danger' | 'inherit';
    command?: string;
    commandfor?: string;
    controls?: string;
    current?: string;
    describedby?: string;
    disabled?: boolean;
    download?: boolean;
    expanded?: '' | 'true' | 'false';
    form?: string;
    haspopup?: string;
    href?: string;
    icon?: string;
    label?: string;
    name?: string;
    popovertarget?: string;
    popovertargetaction?: string;
    pressed?: '' | 'true' | 'false' | 'mixed';
    rel?: string;
    round?: boolean;
    size?: 'sm' | 'md' | 'lg';
    target?: string;
    type?: 'button' | 'submit' | 'reset';
    value?: string;
    variant?: 'solid' | 'outline' | 'ghost';
  }

  export function GrantCodesButton(props: ButtonProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesButton };
}

declare module "@grantcodes/ui/components/card/index.js" {

  export interface CardProps {
    flat?: boolean;
  }

  export function GrantCodesCard(props: CardProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesCard };
}

declare module "@grantcodes/ui/components/chat-composer/index.js" {

  export interface ChatComposerProps {
    busy?: boolean;
    placeholder?: string;
  }

  export function GrantCodesChatComposer(props: ChatComposerProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesChatComposer };
}

declare module "@grantcodes/ui/components/chat-markdown/index.js" {

  export interface ChatMarkdownProps {
    streaming?: boolean;
    text?: string;
  }

  export function GrantCodesChatMarkdown(props: ChatMarkdownProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesChatMarkdown };
}

declare module "@grantcodes/ui/components/chat-message/index.js" {

  export interface ChatMessageProps {
    assistantName?: string;
    "assistant-name"?: string;
    message?: unknown;
    renderPart?: unknown;
  }

  export function GrantCodesChatMessage(props: ChatMessageProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesChatMessage };
}

declare module "@grantcodes/ui/components/chat-reasoning/index.js" {

  export interface ChatReasoningProps {
    streaming?: boolean;
    text?: string;
  }

  export function GrantCodesChatReasoning(props: ChatReasoningProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesChatReasoning };
}

declare module "@grantcodes/ui/components/chat-thread-list/index.js" {

  export interface ChatThreadListProps {
    href?: unknown;
    selected?: string;
    threads?: unknown[];
  }

  export function GrantCodesChatThreadList(props: ChatThreadListProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesChatThreadList };
}

declare module "@grantcodes/ui/components/chat-thread/index.js" {

  export interface ChatThreadProps {
    assistantName?: string;
    "assistant-name"?: string;
    atLatest?: boolean;
    messages?: unknown[];
    renderPart?: unknown;
    state?: unknown;
  }

  export function GrantCodesChatThread(props: ChatThreadProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesChatThread };
}

declare module "@grantcodes/ui/components/chat-tool/index.js" {

  export interface ChatToolProps {
    tool?: unknown;
  }

  export function GrantCodesChatTool(props: ChatToolProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesChatTool };
}

declare module "@grantcodes/ui/components/code-preview/index.js" {

  export interface CodePreviewProps {
    language?: string;
    theme?: string;
  }

  export function GrantCodesCodePreview(props: CodePreviewProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesCodePreview };
}

declare module "@grantcodes/ui/components/container/index.js" {

  export interface ContainerProps {
    nopad?: boolean;
    width?: '' | 'wide' | 'full' | 'prose' | 'viewport';
  }

  export function GrantCodesContainer(props: ContainerProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesContainer };
}

declare module "@grantcodes/ui/components/countdown/index.js" {

  export interface CountdownProps {
    "days-label"?: string;
    "hours-label"?: string;
    "minutes-label"?: string;
    "past-message"?: string;
    "seconds-label"?: string;
    "show-seconds"?: boolean;
    target?: string;
  }

  export function GrantCodesCountdown(props: CountdownProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesCountdown };
}

declare module "@grantcodes/ui/components/cta/index.js" {

  export interface CtaProps {
    actions?: unknown[];
    center?: boolean;
    heading?: string;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesCta(props: CtaProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesCta };
}

declare module "@grantcodes/ui/components/dialog/index.js" {

  export interface DialogProps {
    fullscreen?: boolean;
    open?: boolean;
  }

  export function GrantCodesDialog(props: DialogProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesDialog };
}

declare module "@grantcodes/ui/components/dropdown/index.js" {

  export interface DropdownProps {
    open?: boolean;
    placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  }

  export function GrantCodesDropdown(props: DropdownProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesDropdown };
}

declare module "@grantcodes/ui/components/dropzone/index.js" {

  export interface DropzoneProps {
    fullscreen?: boolean;
  }

  export function GrantCodesDropzone(props: DropzoneProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesDropzone };
}

declare module "@grantcodes/ui/components/feature-list/index.js" {

  export interface FeatureListProps {
    align?: 'start' | 'center';
    columns?: number;
    items?: string;
    subtitle?: string;
    title?: string;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesFeatureList(props: FeatureListProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesFeatureList };
}

declare module "@grantcodes/ui/components/footer/index.js" {

  export interface FooterColumnProps {
    [key: string]: unknown;
  }

  export function GrantCodesFooterColumn(props: FooterColumnProps & import("astro").AstroBuiltinAttributes): any;

  export interface FooterProps {
    columns?: number;
  }

  export function GrantCodesFooter(props: FooterProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesFooterColumn };
  export { GrantCodesFooter };
}

declare module "@grantcodes/ui/components/form-field/index.js" {

  export interface FormFieldProps {
    [key: string]: unknown;
  }

  export function GrantCodesFormField(props: FormFieldProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesFormField };
}

declare module "@grantcodes/ui/components/gallery/index.js" {

  export interface GalleryProps {
    variant?: 'default' | 'filmstrip';
  }

  export function GrantCodesGallery(props: GalleryProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesGallery };
}

declare module "@grantcodes/ui/components/hero/index.js" {

  export interface HeroProps {
    center?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'brand' | 'plain';
  }

  export function GrantCodesHero(props: HeroProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesHero };
}

declare module "@grantcodes/ui/components/icon/index.js" {

  export interface IconProps {
    [key: string]: unknown;
  }

  export function GrantCodesIcon(props: IconProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesIcon };
}

declare module "@grantcodes/ui/components/list/index.js" {

  export interface ListProps {
    plain?: boolean;
  }

  export function GrantCodesList(props: ListProps & import("astro").AstroBuiltinAttributes): any;

  export interface ListItemProps {
    [key: string]: unknown;
  }

  export function GrantCodesListItem(props: ListItemProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesList };
  export { GrantCodesListItem };
}

declare module "@grantcodes/ui/components/loading/index.js" {

  export interface LoadingProps {
    [key: string]: unknown;
  }

  export function GrantCodesLoading(props: LoadingProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesLoading };
}

declare module "@grantcodes/ui/components/logo-cloud/index.js" {

  export interface LogoCloudProps {
    align?: 'start' | 'center';
    logos?: string;
    title?: string;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesLogoCloud(props: LogoCloudProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesLogoCloud };
}

declare module "@grantcodes/ui/components/map/index.js" {

  export interface MapProps {
    "directions-url"?: string;
    cooperativeGestures?: boolean;
    "cooperative-gestures"?: boolean;
    height?: string;
    label?: string;
    lat?: string;
    lng?: string;
    zoom?: number;
  }

  export function GrantCodesMap(props: MapProps & import("astro").AstroBuiltinAttributes): any;

  export interface MapMarkerProps {
    lat?: string;
    lng?: string;
  }

  export function GrantCodesMapMarker(props: MapMarkerProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesMap };
  export { GrantCodesMapMarker };
}

declare module "@grantcodes/ui/components/media-text/index.js" {

  export interface MediaTextProps {
    reverse?: boolean;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesMediaText(props: MediaTextProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesMediaText };
}

declare module "@grantcodes/ui/components/menu-toggle/index.js" {

  export interface MenuToggleProps {
    controls?: string;
    expanded?: boolean;
  }

  export function GrantCodesMenuToggle(props: MenuToggleProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesMenuToggle };
}

declare module "@grantcodes/ui/components/newsletter/index.js" {

  export interface NewsletterProps {
    action?: string;
    align?: 'start' | 'center';
    buttonLabel?: string;
    "button-label"?: string;
    disclaimer?: string;
    method?: 'get' | 'post';
    placeholder?: string;
    text?: string;
    title?: string;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesNewsletter(props: NewsletterProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesNewsletter };
}

declare module "@grantcodes/ui/components/notice/index.js" {

  export interface NoticeProps {
    variant?: 'info' | 'success' | 'warning' | 'danger';
  }

  export function GrantCodesNotice(props: NoticeProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesNotice };
}

declare module "@grantcodes/ui/components/pagination/index.js" {

  export interface PaginationProps {
    nextHref?: string;
    "next-href"?: string;
    page?: number;
    pages?: number;
    previousHref?: string;
    "previous-href"?: string;
  }

  export function GrantCodesPagination(props: PaginationProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesPagination };
}

declare module "@grantcodes/ui/components/person/index.js" {

  export interface PersonProps {
    alt?: string;
    avatar?: string;
    company?: string;
    name?: string;
    role?: string;
    size?: string;
  }

  export function GrantCodesPerson(props: PersonProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesPerson };
}

declare module "@grantcodes/ui/components/popover/index.js" {

  export interface PopoverProps {
    open?: boolean;
    placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
  }

  export function GrantCodesPopover(props: PopoverProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesPopover };
}

declare module "@grantcodes/ui/components/post/index.js" {

  export interface PostHeaderProps {
    [key: string]: unknown;
  }

  export function GrantCodesPostHeader(props: PostHeaderProps & import("astro").AstroBuiltinAttributes): any;

  export interface PostContextProps {
    type?: string;
  }

  export function GrantCodesPostContext(props: PostContextProps & import("astro").AstroBuiltinAttributes): any;

  export interface PostContentProps {
    collapsible?: boolean;
  }

  export function GrantCodesPostContent(props: PostContentProps & import("astro").AstroBuiltinAttributes): any;

  export interface PostFooterProps {
    [key: string]: unknown;
  }

  export function GrantCodesPostFooter(props: PostFooterProps & import("astro").AstroBuiltinAttributes): any;

  export interface PostResponsesProps {
    heading?: string;
    variant?: string;
  }

  export function GrantCodesPostResponses(props: PostResponsesProps & import("astro").AstroBuiltinAttributes): any;

  export interface PostTitleProps {
    level?: number;
  }

  export function GrantCodesPostTitle(props: PostTitleProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesPostHeader };
  export { GrantCodesPostContext };
  export { GrantCodesPostContent };
  export { GrantCodesPostFooter };
  export { GrantCodesPostResponses };
  export { GrantCodesPostTitle };
}

declare module "@grantcodes/ui/components/pricing/index.js" {

  export interface PricingProps {
    align?: 'start' | 'center';
    subtitle?: string;
    tiers?: string;
    title?: string;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesPricing(props: PricingProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesPricing };
}

declare module "@grantcodes/ui/components/shape/index.js" {

  export interface ShapeProps {
    animated?: boolean;
    corner?: unknown;
    seed?: unknown;
  }

  export function GrantCodesShape(props: ShapeProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesShape };
}

declare module "@grantcodes/ui/components/sidebar/index.js" {

  export interface SidebarProps {
    controlled?: boolean;
    open?: boolean;
  }

  export function GrantCodesSidebar(props: SidebarProps & import("astro").AstroBuiltinAttributes): any;

  export interface SidebarToggleProps {
    for?: string;
  }

  export function GrantCodesSidebarToggle(props: SidebarToggleProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesSidebar };
  export { GrantCodesSidebarToggle };
}

declare module "@grantcodes/ui/components/split-bar/index.js" {

  export interface SplitBarProps {
    segments?: unknown[];
  }

  export function GrantCodesSplitBar(props: SplitBarProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesSplitBar };
}

declare module "@grantcodes/ui/components/stats/index.js" {

  export interface StatsProps {
    align?: 'start' | 'center';
    columns?: number;
    items?: string;
    title?: string;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesStats(props: StatsProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesStats };
}

declare module "@grantcodes/ui/components/tabs/index.js" {

  export interface TabsProps {
    label?: string;
    selected?: number;
  }

  export function GrantCodesTabs(props: TabsProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesTabs };
}

declare module "@grantcodes/ui/components/testimonials/index.js" {

  export interface TestimonialsProps {
    align?: 'start' | 'center';
    items?: string;
    layout?: string;
    title?: string;
    variant?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesTestimonials(props: TestimonialsProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesTestimonials };
}

declare module "@grantcodes/ui/components/toast/index.js" {

  export interface ToastProps {
    dismissible?: boolean;
    duration?: number;
    heading?: string;
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
    variant?: unknown;
  }

  export function GrantCodesToast(props: ToastProps & import("astro").AstroBuiltinAttributes): any;

  export interface ToastContainerProps {
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  }

  export function GrantCodesToastContainer(props: ToastContainerProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesToast };
  export { GrantCodesToastContainer };
}

declare module "@grantcodes/ui/components/tooltip/index.js" {

  export interface TooltipProps {
    kind?: 'description' | 'label';
  }

  export function GrantCodesTooltip(props: TooltipProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesTooltip };
}
