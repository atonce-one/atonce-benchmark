import { useState } from 'react';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type SegmentItem = {
    label: Text;
};

type SegmentControlProps = {
    items?: SegmentItem[];
    value?: number;
    defaultValue?: number;
    onChange?: (index: number) => void;
    ariaLabel?: Text;
};

const defaultItems: SegmentItem[] = [{ label: 'Телефон' }, { label: 'Email' }];

/**
 * Part, not a section. A two-way pill that switches the field under it; not category chips and not underline tabs.
 * Auth uses it above the phone or email field. Do not replace it with CategoryTabs or ScrollableTabs.
 * Copy one of these:
 * - Phone — <SegmentControl />.
 * - Email — <SegmentControl defaultValue={1} />.
 * @labels ivi, component
 */
const SegmentControl = ({
    items = defaultItems,
    value,
    defaultValue = 0,
    onChange,
    ariaLabel = 'Способ входа',
}: SegmentControlProps) => {
    const [internal, setInternal] = useState(defaultValue);
    const active = value ?? internal;
    return (
        <div role="tablist" aria-label={ariaLabel} className="flex w-full gap-1 rounded-full bg-surface-base-plate p-1">
            {items.map((item, index) => {
                const selected = index === active;
                return (
                    <button
                        key={item.label}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        className={[
                            'min-w-0 flex-1 rounded-full px-3 py-2 font-sans text-caption',
                            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary',
                            selected ? 'bg-surface-base-selected text-text-base-primary' : 'bg-transparent text-text-base-secondary',
                        ].join(' ')}
                        onClick={() => {
                            if (value === undefined) setInternal(index);
                            onChange?.(index);
                        }}
                    >
                        {item.label}
                    </button>
                );
            })}
        </div>
    );
};

export const segmentControlMeta = {
    value: { label: 'Selected index' },
    defaultValue: { label: 'Initial index' },
    onChange: { hidden: true },
    ariaLabel: { hidden: true },
} satisfies PropMeta<SegmentControlProps>;

export const segmentControlVariants = [
    { name: 'Phone', element: <SegmentControl /> },
    { name: 'Email', element: <SegmentControl defaultValue={1} /> },
] satisfies ComponentVariants;

export { SegmentControl };
export default SegmentControl;
