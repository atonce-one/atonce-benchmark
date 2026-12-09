import { useState } from 'react';
import type { ComponentVariants, PropMeta, Text } from './types';

type SwitcherProps = {
    ariaLabel: Text;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    className?: Text;
};

/**
 * Part, not a section. The small on/off toggle used in a list row; not the row itself.
 * A track with a knob. Cell places it on the right. Do not choose it instead of the whole row.
 * Copy one of these:
 * - Off — <Switcher ariaLabel="Выключен" />.
 * - On — <Switcher ariaLabel="Включен" defaultChecked />.
 * - Disabled — <Switcher ariaLabel="Недоступен" disabled />.
 * - Disabled · on — <Switcher ariaLabel="Недоступен, включен" defaultChecked disabled />.
 * @labels ivi, component
 */
const Switcher = ({ ariaLabel, checked, defaultChecked = false, onChange, disabled = false, className = '' }: SwitcherProps) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const value = checked ?? internalChecked;
    return (
        <button
            type="button"
            role="switch"
            aria-label={ariaLabel}
            aria-checked={value}
            disabled={disabled}
            className={[
                'group tap-highlight-transparent relative box-border inline-flex h-5 w-8 flex-none cursor-pointer items-center rounded-full border-0 bg-surface-base-elevated p-0.5 transition-colors duration-150 motion-reduce:transition-none',
                'before:absolute before:-inset-x-1.5 before:-inset-y-3',
                'aria-checked:bg-surface-brand-primary',
                'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-base-primary',
                'disabled:cursor-default disabled:opacity-48',
                className,
            ].join(' ')}
            onClick={() => {
                if (disabled) return;
                if (checked === undefined) setInternalChecked(!value);
                onChange?.(!value);
            }}
        >
            <span className="pointer-events-none size-4 rounded-full bg-text-base-primary transition-transform duration-150 group-aria-checked:translate-x-3 motion-reduce:transition-none" />
        </button>
    );
};

export const switcherMeta = {
    checked: { label: 'On' },
    defaultChecked: { label: 'Initially on' },
    onChange: { hidden: true },
    className: { hidden: true },
    ariaLabel: { hidden: true },
} satisfies PropMeta<SwitcherProps>;

export const switcherVariants = [
    { name: 'Off', element: <Switcher ariaLabel="Выключен" /> },
    { name: 'On', element: <Switcher ariaLabel="Включен" defaultChecked /> },
    { name: 'Disabled', element: <Switcher ariaLabel="Недоступен" disabled /> },
    { name: 'Disabled · on', element: <Switcher ariaLabel="Недоступен, включен" defaultChecked disabled /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex gap-6 bg-surface-base-page p-6">
        <Switcher ariaLabel="Выключен" />
        <Switcher ariaLabel="Включен" defaultChecked />
        <Switcher ariaLabel="Недоступен" disabled />
    </div>
);

export { Switcher };
export { Preview as SwitcherPreview };
