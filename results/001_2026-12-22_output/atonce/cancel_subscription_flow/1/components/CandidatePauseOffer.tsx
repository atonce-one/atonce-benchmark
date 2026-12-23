import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type PauseOfferEmphasis = 'leading' | 'secondary';
type PauseOfferSidePadding = 'Default' | 'None' | 'Escape';
type PauseOfferBackground = 'Transparent' | 'Primary' | 'Secondary';
type PauseOfferGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type PauseOption = {
    months: number;
    label: Text;
    resumeText: Text;
    buttonLabel: Text;
};

type CandidatePauseOfferProps = {
    title?: Text;
    subtitle?: Multiline;
    options?: PauseOption[];
    value?: number;
    defaultValue?: number;
    emphasis?: PauseOfferEmphasis;
    buttonEnabled?: boolean;
    onChange?: (months: number) => void;
    onButtonClick?: (months: number) => void;
    ariaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: PauseOfferSidePadding;
    background?: PauseOfferBackground;
    backgroundColor?: Color;
    gap?: PauseOfferGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const BUTTON_STYLE: Record<PauseOfferEmphasis, 'primary' | 'secondaryOverlay'> = {
    leading: 'primary',
    secondary: 'secondaryOverlay',
};

const KEY_STEP: Record<string, number> = {
    ArrowRight: 1,
    ArrowDown: 1,
    ArrowLeft: -1,
    ArrowUp: -1,
};

const defaultOptions: PauseOption[] = [
    {
        months: 1,
        label: '1\u00A0month',
        resumeText: 'Resumes 12\u00A0July, next charge 399\u00A0₽',
        buttonLabel: 'Pause for 1\u00A0month',
    },
    {
        months: 2,
        label: '2\u00A0months',
        resumeText: 'Resumes 12\u00A0August, next charge 399\u00A0₽',
        buttonLabel: 'Pause for 2\u00A0months',
    },
    {
        months: 3,
        label: '3\u00A0months',
        resumeText: 'Resumes 12\u00A0September, next charge 399\u00A0₽',
        buttonLabel: 'Pause for 3\u00A0months',
    },
];

/**
 * Section. A pause offer on a plate: a title, a choice of 1, 2 or 3 months, the resume date with the next charge, and one action button; not a discount offer and not a tariff picker.
 * Use it on a retention screen, as the lead offer or below another one. For an offer without a choice use Widget. Do not put it inside Widget.
 * Beside Widget, set sidePadding="None" so that both plates share the same edges.
 * Copy one of these:
 * - Leading offer — <CandidatePauseOffer />.
 * - Additional offer — <CandidatePauseOffer emphasis="secondary" />.
 * - Three months selected — <CandidatePauseOffer defaultValue={3} />.
 * - Button disabled — <CandidatePauseOffer buttonEnabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidatePauseOffer = ({
    title = 'Pause instead of cancelling',
    subtitle = 'No charges during the pause. Your history and recommendations stay.',
    options = defaultOptions,
    value,
    defaultValue = 1,
    emphasis = 'leading',
    buttonEnabled = true,
    onChange,
    onButtonClick,
    ariaLabel = 'Pause length',
    spacingTop = 4,
    spacingBottom = 0,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidatePauseOfferProps) => {
    const titleId = useId();
    const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const [internal, setInternal] = useState(defaultValue);

    const months = value ?? internal;
    const selectedIndex = Math.max(
        0,
        options.findIndex((option) => option.months === months),
    );
    const selectedOption: PauseOption | undefined = options[selectedIndex];

    const select = (index: number) => {
        const next = options[index];
        if (!next || next.months === selectedOption?.months) return;
        if (value === undefined) setInternal(next.months);
        onChange?.(next.months);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const step = KEY_STEP[event.key];
        if (!step) return;
        event.preventDefault();
        const nextIndex = (index + step + options.length) % options.length;
        select(nextIndex);
        optionRefs.current[nextIndex]?.focus();
    };

    if (!selectedOption) return null;

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? (title ? titleId : undefined)}
        >
            <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-4 font-sans text-text-base-primary">
                {(title || subtitle) && (
                    <div className="flex flex-col gap-1">
                        {title && (
                            <h2 id={titleId} className="text-title-s font-bold">
                                {title}
                            </h2>
                        )}
                        {subtitle && (
                            <p className="whitespace-pre-line text-callout font-regular text-text-base-secondary">{subtitle}</p>
                        )}
                    </div>
                )}
                <div className="flex flex-col gap-3">
                    <div role="radiogroup" aria-label={ariaLabel} className="flex w-full gap-1 rounded-full bg-surface-base-page p-1">
                        {options.map((option, index) => {
                            const selected = index === selectedIndex;
                            return (
                                <button
                                    key={option.months}
                                    ref={(node) => {
                                        optionRefs.current[index] = node;
                                    }}
                                    type="button"
                                    role="radio"
                                    aria-checked={selected}
                                    tabIndex={selected ? 0 : -1}
                                    className={[
                                        'h-12 min-w-0 flex-1 cursor-pointer rounded-full px-2 text-center text-callout tap-highlight-transparent',
                                        'active:opacity-60',
                                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary',
                                        selected
                                            ? 'bg-surface-base-selected font-medium text-text-base-primary'
                                            : 'bg-transparent font-regular text-text-base-secondary',
                                    ].join(' ')}
                                    onClick={() => select(index)}
                                    onKeyDown={(event) => handleKeyDown(event, index)}
                                >
                                    {option.label}
                                </button>
                            );
                        })}
                    </div>
                    <p aria-live="polite" className="text-callout font-regular text-text-base-primary">
                        {selectedOption.resumeText}
                    </p>
                </div>
                <Button
                    style={BUTTON_STYLE[emphasis]}
                    size={48}
                    fullWidth
                    disabled={!buttonEnabled}
                    label={selectedOption.buttonLabel}
                    onClick={() => onButtonClick?.(selectedOption.months)}
                />
            </div>
        </Section>
    );
};

export const candidatePauseOfferMeta = {
    subtitle: { hideable: true },
    options: { label: 'Pause lengths' },
    value: { hidden: true },
    defaultValue: { label: 'Selected months' },
    onChange: { hidden: true },
    onButtonClick: { hidden: true },
    ariaLabel: { hidden: true },
    backgroundColor: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidatePauseOfferProps>;

export const candidatePauseOfferVariants = [
    { name: 'Leading · 1 month', element: <CandidatePauseOffer /> },
    { name: 'Leading · 2 months', element: <CandidatePauseOffer defaultValue={2} /> },
    { name: 'Leading · 3 months', element: <CandidatePauseOffer defaultValue={3} /> },
    { name: 'Secondary', element: <CandidatePauseOffer emphasis="secondary" /> },
    { name: 'Button disabled', element: <CandidatePauseOffer buttonEnabled={false} /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col">
        <span className="font-sans text-callout font-medium text-text-base-tertiary">{label}</span>
        {children}
    </div>
);

const ReportingExample = () => {
    const [months, setMonths] = useState(2);
    const [reported, setReported] = useState<number | null>(null);
    return (
        <PreviewGroup label="Controlled · press an option, or use Tab and arrows">
            <CandidatePauseOffer sidePadding="None" value={months} onChange={setMonths} onButtonClick={setReported} />
            <span className="mt-3 font-sans text-callout text-text-base-secondary">
                {reported === null ? 'Button not pressed yet' : `Reported length in months: ${reported}`}
            </span>
        </PreviewGroup>
    );
};

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-4">
        <PreviewGroup label="Leading · 1 month">
            <CandidatePauseOffer sidePadding="None" />
        </PreviewGroup>
        <ReportingExample />
        <PreviewGroup label="Leading · 3 months">
            <CandidatePauseOffer sidePadding="None" defaultValue={3} />
        </PreviewGroup>
        <PreviewGroup label="Secondary">
            <CandidatePauseOffer sidePadding="None" emphasis="secondary" />
        </PreviewGroup>
        <PreviewGroup label="Button disabled">
            <CandidatePauseOffer sidePadding="None" buttonEnabled={false} />
        </PreviewGroup>
    </div>
);

export { CandidatePauseOffer };
export { Preview as CandidatePauseOfferPreview };
