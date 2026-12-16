import type { CustomElements } from '@grantcodes/ui/custom-elements';
import type { GrantCodesDialog, GrantCodesPopover } from '@grantcodes/ui';
import { ArrowRight as arrowRightSvg } from '@grantcodes/ui/icons';
import { Reply, type LucideProps } from '@grantcodes/ui/icons/react';
// @ts-expect-error unknown icon exports must be rejected
import { NotAnIcon } from '@grantcodes/ui/icons/react';
import { GrantCodesDialog as DeepGrantCodesDialog } from '@grantcodes/ui/components/dialog/index.js';
import { GrantCodesPopover as DeepGrantCodesPopover } from '@grantcodes/ui/components/popover/index.js';
import { useRef } from 'react';

// How a React 19 app types the tags: the generated CustomElements map becomes JSX intrinsics.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends CustomElements {}
  }
}

const iconProps: LucideProps = { size: '1em', strokeWidth: 1.5 };
const staticIcon: string = arrowRightSvg;

void staticIcon;
void NotAnIcon;

export function Consumer() {
  const dialogRef = useRef<GrantCodesDialog>(null);
  const popoverRef = useRef<GrantCodesPopover>(null);

  return (
    <>
      <grantcodes-button size="sm" color="danger" variant="ghost">
        <button type="button">Delete</button>
      </grantcodes-button>
      <grantcodes-button block>
        <button type="submit" form="settings">
          Save
        </button>
      </grantcodes-button>
      {/* @ts-expect-error size is a closed union */}
      <grantcodes-button size="xl" />
      {/* @ts-expect-error variant is a closed union */}
      <grantcodes-button variant="solid-ish" />
      <grantcodes-button-group variant="spaced" orientation="vertical" aria-label="Post actions">
        <button type="button">Like</button>
      </grantcodes-button-group>
      {/* @ts-expect-error orientation is a closed union */}
      <grantcodes-button-group orientation="diagonal" />
      <grantcodes-dialog ref={dialogRef} fullscreen>
        <dialog>Dialog content</dialog>
      </grantcodes-dialog>
      <grantcodes-popover
        ref={popoverRef}
        placement="top-end"
        ontoggle={(event) => {
          const open: boolean = event.detail.open;
          void open;
        }}
      >
        <button slot="trigger" type="button">
          Open
        </button>
        <div>Content</div>
      </grantcodes-popover>
      {/* @ts-expect-error placement is a closed union */}
      <grantcodes-popover placement="left" />
      <grantcodes-icon>
        <Reply {...iconProps} aria-hidden="true" />
      </grantcodes-icon>
      <grantcodes-icon role="img" aria-label="Reply">
        <Reply {...iconProps} />
      </grantcodes-icon>
      <grantcodes-dropdown
        onselect={(event) => {
          const item: HTMLElement = event.detail.item;
          void item;
        }}
      />
      <grantcodes-map label="Check-ins">
        <grantcodes-map-marker lat={41.39} lng="2.17">
          <button type="button">Ada</button>
        </grantcodes-map-marker>
        {/* @ts-expect-error markers take lat and lng */}
        <grantcodes-map-marker latitude={41.39} />
      </grantcodes-map>
      <Reply size="1em" role="img" aria-label="Reply" />
      {/* @ts-expect-error icon props retain Lucide types */}
      <Reply strokeWidth={{ invalid: true }} />
    </>
  );
}

void DeepGrantCodesDialog;
void DeepGrantCodesPopover;
