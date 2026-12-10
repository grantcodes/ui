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
    active?: boolean;
    align?: string | 'start' | 'center';
    alt?: string;
    "aria-current"?: unknown;
    "aria-expanded"?: unknown;
    "aria-haspopup"?: unknown;
    "aria-pressed"?: unknown;
    "assistant-name"?: string;
    assistantName?: string;
    atLatest?: boolean;
    avatar?: string;
    block?: boolean;
    busy?: boolean;
    button?: string;
    "button-label"?: string;
    buttonLabel?: string;
    caption?: string;
    center?: boolean;
    class?: string;
    collapsible?: boolean;
    color?: 'default' | 'primary' | 'secondary' | 'neutral' | 'danger' | 'inherit';
    columns?: number;
    company?: string;
    containerId?: string;
    controlled?: boolean;
    controlsElement?: unknown;
    "cooperative-gestures"?: boolean;
    cooperativeGestures?: boolean;
    cta?: string;
    current?: boolean;
    "days-label"?: string;
    description?: string;
    direction?: 'vertical' | 'horizontal';
    "directions-url"?: string;
    disabled?: boolean;
    disclaimer?: string;
    dismissable?: boolean;
    dismissible?: boolean;
    duration?: number;
    error?: unknown;
    expanded?: boolean;
    flat?: boolean;
    for?: string;
    form?: string;
    fullscreen?: boolean;
    fullscreenOnDrag?: boolean;
    hasFooter?: boolean;
    hasHeader?: boolean;
    heading?: string;
    height?: number | string;
    help?: unknown;
    hidden?: boolean | string;
    "hours-label"?: string;
    href?: string | unknown;
    id?: string;
    index?: number;
    initials?: string;
    items?: string;
    label?: string;
    lang?: string;
    language?: string;
    lat?: string;
    layout?: string;
    level?: number;
    lng?: string;
    logos?: string;
    media?: string;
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
    placement?: string | unknown;
    plain?: boolean;
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
    "previous-href"?: string;
    previousHref?: string;
    "primary-action"?: string;
    primaryAction?: string;
    rel?: string | unknown;
    renderPart?: unknown;
    reverse?: boolean;
    role?: string;
    round?: boolean;
    "secondary-action"?: string;
    secondaryAction?: string;
    "seconds-label"?: string;
    segments?: unknown[];
    selected?: string;
    separator?: string;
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
    target?: string | unknown;
    text?: string;
    theme?: string;
    threads?: unknown[];
    thumbnail?: string;
    tiers?: string;
    title?: string;
    tone?: 'page' | 'raised' | 'brand' | 'plain';
    tool?: unknown;
    transparent?: boolean;
    type?: string;
    value?: string;
    variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'joined' | 'spaced' | 'solid' | 'outline' | 'ghost' | string;
    width?: number;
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

  export interface AccordionItemProps {
    open?: boolean;
    title?: string;
  }

  export function GrantCodesAccordionItem(props: AccordionItemProps & import("astro").AstroBuiltinAttributes): any;

  export default GrantCodesAccordion;
  export { GrantCodesAccordion };
  export { GrantCodesAccordionItem };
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
    variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  }

  export function GrantCodesBadge(props: BadgeProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesBadge };
}

declare module "@grantcodes/ui/components/breadcrumb/index.js" {

  export interface BreadcrumbProps {
    separator?: string;
  }

  export function GrantCodesBreadcrumb(props: BreadcrumbProps & import("astro").AstroBuiltinAttributes): any;

  export interface BreadcrumbItemProps {
    current?: boolean;
    href?: string;
  }

  export function GrantCodesBreadcrumbItem(props: BreadcrumbItemProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesBreadcrumb };
  export { GrantCodesBreadcrumbItem };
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
    disabled?: boolean;
    form?: string;
    href?: string;
    name?: string;
    rel?: string;
    round?: boolean;
    size?: 'sm' | 'md' | 'lg';
    target?: string;
    type?: string;
    value?: string;
    variant?: 'solid' | 'outline' | 'ghost';
    "aria-current"?: unknown;
    "aria-expanded"?: unknown;
    "aria-haspopup"?: unknown;
    "aria-pressed"?: unknown;
  }

  export function GrantCodesButton(props: ButtonProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesButton };
}

declare module "@grantcodes/ui/components/card/index.js" {

  export interface CardProps {
    flat?: boolean;
    hasFooter?: boolean;
    hasHeader?: boolean;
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
    align?: string;
    nopad?: boolean;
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

declare module "@grantcodes/ui/components/crop/index.js" {

  export interface CropProps {
    [key: string]: unknown;
  }

  export function GrantCodesCrop(props: CropProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesCrop };
}

declare module "@grantcodes/ui/components/cta/index.js" {

  export interface CtaProps {
    align?: 'start' | 'center';
    primaryAction?: string;
    "primary-action"?: string;
    secondaryAction?: string;
    "secondary-action"?: string;
    text?: string;
    title?: string;
    tone?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesCta(props: CtaProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesCta };
}

declare module "@grantcodes/ui/components/dialog/index.js" {

  export interface DialogProps {
    dismissible?: boolean;
    fullscreen?: boolean;
    open?: boolean;
  }

  export function GrantCodesDialog(props: DialogProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesDialog };
}

declare module "@grantcodes/ui/components/divider/index.js" {

  export interface DividerProps {
    [key: string]: unknown;
  }

  export function GrantCodesDivider(props: DividerProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesDivider };
}

declare module "@grantcodes/ui/components/dropdown/index.js" {

  export interface DropdownProps {
    open?: boolean;
    placement?: string;
  }

  export function GrantCodesDropdown(props: DropdownProps & import("astro").AstroBuiltinAttributes): any;

  export interface DropdownItemProps {
    disabled?: boolean;
  }

  export function GrantCodesDropdownItem(props: DropdownItemProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesDropdown };
  export { GrantCodesDropdownItem };
}

declare module "@grantcodes/ui/components/dropzone/index.js" {

  export interface DropzoneProps {
    fullscreenOnDrag?: boolean;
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
    tone?: 'page' | 'raised' | 'brand';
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
    direction?: 'vertical' | 'horizontal';
    error?: unknown;
    help?: unknown;
    label?: string;
  }

  export function GrantCodesFormField(props: FormFieldProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesFormField };
}

declare module "@grantcodes/ui/components/gallery/index.js" {

  export interface GalleryProps {
    variant?: string;
  }

  export function GrantCodesGallery(props: GalleryProps & import("astro").AstroBuiltinAttributes): any;

  export interface GalleryImageProps {
    alt?: string;
    caption?: string;
    height?: number;
    src?: string;
    thumbnail?: string;
    width?: number;
  }

  export function GrantCodesGalleryImage(props: GalleryImageProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesGallery };
  export { GrantCodesGalleryImage };
}

declare module "@grantcodes/ui/components/hero/index.js" {

  export interface HeroProps {
    button?: string;
    center?: boolean;
    href?: string;
    size?: string;
    subtitle?: string;
    title?: string;
    tone?: 'brand' | 'plain';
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
    current?: boolean;
    href?: unknown;
    rel?: unknown;
    target?: unknown;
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
    tone?: 'page' | 'raised' | 'brand';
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
    cta?: string;
    media?: string;
    reverse?: boolean;
    text?: string;
    title?: string;
    tone?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesMediaText(props: MediaTextProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesMediaText };
}

declare module "@grantcodes/ui/components/menu-toggle/index.js" {

  export interface MenuToggleProps {
    controlsElement?: unknown;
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
    tone?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesNewsletter(props: NewsletterProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesNewsletter };
}

declare module "@grantcodes/ui/components/notice/index.js" {

  export interface NoticeProps {
    dismissable?: boolean;
    title?: string;
    variant?: string;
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
    placement?: unknown;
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
    tone?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesPricing(props: PricingProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesPricing };
}

declare module "@grantcodes/ui/components/shape/index.js" {

  export interface ShapeProps {
    [key: string]: unknown;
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
    tone?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesStats(props: StatsProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesStats };
}

declare module "@grantcodes/ui/components/tabs/index.js" {

  export interface TabProps {
    active?: boolean;
    containerId?: string;
    index?: number;
    label?: string;
  }

  export function GrantCodesTab(props: TabProps & import("astro").AstroBuiltinAttributes): any;

  export interface TabsProps {
    label?: string;
  }

  export function GrantCodesTabs(props: TabsProps & import("astro").AstroBuiltinAttributes): any;

  export interface TabsButtonProps {
    active?: boolean;
    containerId?: string;
    index?: number;
    label?: string;
  }

  export function GrantCodesTabsButton(props: TabsButtonProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesTab };
  export { GrantCodesTabs };
  export { GrantCodesTabsButton };
}

declare module "@grantcodes/ui/components/testimonials/index.js" {

  export interface TestimonialsProps {
    align?: 'start' | 'center';
    items?: string;
    layout?: string;
    title?: string;
    tone?: 'page' | 'raised' | 'brand';
  }

  export function GrantCodesTestimonials(props: TestimonialsProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesTestimonials };
}

declare module "@grantcodes/ui/components/toast/index.js" {

  export interface ToastProps {
    dismissible?: boolean;
    duration?: number;
    position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
    title?: string;
    variant?: 'info' | 'success' | 'warning' | 'error';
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
    description?: string;
    label?: string;
  }

  export function GrantCodesTooltip(props: TooltipProps & import("astro").AstroBuiltinAttributes): any;

  export { GrantCodesTooltip };
}
