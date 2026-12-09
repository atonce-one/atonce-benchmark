import type { ReactNode } from 'react';
import type { ComponentVariants, PropMeta } from '@ds/components/types';

type SheetProps = {
    top?: ReactNode;
    children?: ReactNode;
};

/**
 * Section. A bottom sheet with a grabber and a soft glow on a dark page; not a full-screen form and not a dialog.
 * Holds a short task: chapters, the TV guide, the rating form, creating a kids account. Do not replace it with Sticky or with a plain Section.
 * Copy one of these:
 * - Glow — <Sheet />.
 * @labels ivi, section
 */
const Sheet = ({ top, children }: SheetProps) => (
    <div className="flex min-h-dvh flex-col bg-surface-base-page">
        {top}
        <div className="relative mt-auto rounded-t-lg bg-surface-base-modal pt-3 pb-4">
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 h-subscription-pack-glow-h w-subscription-pack-glow-w -translate-x-1/2 rounded-subscription-pack-glow bg-surface-brand-primary opacity-40 blur-subscription-pack-glow"
            />
            <span aria-hidden="true" className="mx-auto mb-2 block h-1 w-10 rounded-full bg-surface-base-elevated" />
            {children}
        </div>
    </div>
);

export const sheetMeta = {} satisfies PropMeta<SheetProps>;

export const sheetVariants = [{ name: 'Glow', element: <Sheet /> }] satisfies ComponentVariants;

export { Sheet };
export default Sheet;
