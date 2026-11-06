import { useState } from 'react';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type CheckOptionProps = {
    label: Text;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
};

/**
 * Part, not a section. One rounded reason row with a checkbox; not a settings switch and not the survey page.
 * Survey stacks these in a Section. Do not replace it with Cell or with Switcher.
 * Copy one of these:
 * - Off — <CheckOption label="Слишком дорого" />.
 * - On — <CheckOption label="Слишком дорого" defaultChecked />.
 * @labels ivi, component
 */
const CheckOption = ({ label, checked, defaultChecked = false, onChange, disabled = false }: CheckOptionProps) => {
    const [internal, setInternal] = useState(defaultChecked);
    const value = checked ?? internal;
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={value}
            disabled={disabled}
            className={[
                'flex min-h-14 w-full items-center gap-3 rounded-lg bg-surface-base-plate px-4 py-4 text-left font-sans text-body text-text-base-primary',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary',
                'disabled:cursor-default disabled:opacity-48',
            ].join(' ')}
            onClick={() => {
                if (disabled) return;
                const next = !value;
                if (checked === undefined) setInternal(next);
                onChange?.(next);
            }}
        >
            <span
                aria-hidden="true"
                className={[
                    'inline-flex size-5 shrink-0 items-center justify-center rounded-sm',
                    value ? 'bg-surface-brand-primary text-text-base-primary' : 'bg-surface-base-elevated',
                ].join(' ')}
            >
                {value ? (
                    <svg viewBox="0 0 16 16" className="size-3" fill="none">
                        <path d="M3 8.2 6.2 11.5 13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                ) : null}
            </span>
            <span className="min-w-0">{label}</span>
        </button>
    );
};

export const checkOptionMeta = {
    label: { label: 'Reason' },
    checked: { label: 'Checked' },
    defaultChecked: { label: 'Initially checked' },
    onChange: { hidden: true },
    disabled: { label: 'Disabled' },
} satisfies PropMeta<CheckOptionProps>;

export const checkOptionVariants = [
    { name: 'Off', element: <CheckOption label="Слишком дорого" /> },
    { name: 'On', element: <CheckOption label="Слишком дорого" defaultChecked /> },
    { name: 'Disabled', element: <CheckOption label="Не пользуюсь" disabled /> },
] satisfies ComponentVariants;

export { CheckOption };
export default CheckOption;
