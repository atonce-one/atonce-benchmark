import { useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type SectionSidePadding = 'Default' | 'None' | 'Escape';
type SectionBackground = 'Transparent' | 'Primary' | 'Secondary';
type SectionGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type RetentionOfferDuration = {
    id: string;
    label: Text;
    resultText?: Text;
    enabled?: boolean;
};

type RetentionOffer = {
    id: string;
    title: Text;
    text?: Multiline;
    price?: Text;
    pricePeriod?: Text;
    oldPrice?: Text;
    badgeText?: Text;
    durations?: RetentionOfferDuration[];
    enabled?: boolean;
};

type CandidateRetentionOfferPickerProps = {
    offers?: RetentionOffer[];
    value?: Text;
    defaultValue?: Text;
    durationValue?: Text;
    defaultDurationValue?: Text;
    enabled?: boolean;
    onChange?: (offerId: string, durationId?: string) => void;
    onDurationChange?: (durationId: string, offerId: string) => void;
    ariaLabel?: Text;
    durationsAriaLabel?: Text;
    oldPriceAriaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SectionSidePadding;
    background?: SectionBackground;
    backgroundColor?: Color;
    gap?: SectionGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

type Choice = { id: string; enabled?: boolean };

const GAP_CLASS: Record<SectionGap, string> = {
    None: 'gap-0',
    Joined: 'gap-px',
    Tight: 'gap-1',
    Small: 'gap-2',
    Medium: 'gap-3',
    Wide: 'gap-4',
};

const FOCUS_CLASS =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary';

const DEFAULT_OFFERS: RetentionOffer[] = [
    {
        id: 'discount',
        title: '50% off for 3\u00A0months',
        text: 'Then 399\u00A0₽ per month. Cancel anytime.',
        price: '199\u00A0₽',
        pricePeriod: '/mo',
        oldPrice: '399\u00A0₽',
        badgeText: 'Recommended',
    },
    {
        id: 'basic',
        title: 'Switch to a cheaper plan',
        text: 'Same films and series, on one device at a time.',
        price: '249\u00A0₽',
        pricePeriod: '/mo',
    },
    {
        id: 'pause',
        title: 'Pause your subscription',
        text: 'No charges during the pause. Your recommendations stay.',
        durations: [
            { id: '1', label: '1\u00A0month', resultText: 'Resumes on December\u00A012' },
            { id: '2', label: '2\u00A0months', resultText: 'Resumes on January\u00A012' },
            { id: '3', label: '3\u00A0months', resultText: 'Resumes on February\u00A012' },
        ],
    },
];

const isAvailable = (item: Choice) => item.enabled !== false;

// Exactly one item is always chosen: the requested id, else the first available item.
const resolveChoice = <T extends Choice>(items: T[], id?: string): T | undefined =>
    items.find((item) => item.id === id) ?? items.find(isAvailable) ?? items[0];

const getChoiceByKey = <T extends Choice>(items: T[], currentId: string, key: string): T | undefined => {
    const available = items.filter(isAvailable);
    const count = available.length;
    if (count === 0) return undefined;
    const index = Math.max(
        available.findIndex((item) => item.id === currentId),
        0,
    );
    switch (key) {
        case 'ArrowDown':
        case 'ArrowRight':
            return available[(index + 1) % count];
        case 'ArrowUp':
        case 'ArrowLeft':
            return available[(index - 1 + count) % count];
        case 'Home':
            return available[0];
        case 'End':
            return available[count - 1];
        default:
            return undefined;
    }
};

/**
 * Section. A vertical list of retention offers with one selected, prices and an optional row of durations; not a rail of tariffs and not a list of reasons.
 * The page owns the pinned action button and its label. Do not replace it with SubscriptionPlanPicker or with a stack of CheckOption.
 * Copy one of these:
 * - Discount first — <CandidateRetentionOfferPicker />.
 * - Pause expanded — <CandidateRetentionOfferPicker defaultValue="pause" defaultDurationValue="2" />.
 * - Disabled — <CandidateRetentionOfferPicker enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateRetentionOfferPicker = ({
    offers = DEFAULT_OFFERS,
    value,
    defaultValue,
    durationValue,
    defaultDurationValue,
    enabled = true,
    onChange,
    onDurationChange,
    ariaLabel = 'Offers',
    durationsAriaLabel = 'Duration',
    oldPriceAriaLabel = 'instead of',
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Medium',
    className,
    ariaLabelledBy,
}: CandidateRetentionOfferPickerProps) => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const [internalDuration, setInternalDuration] = useState(defaultDurationValue);
    const radios = useRef<Record<string, HTMLButtonElement | null>>({});

    const requestedDuration = durationValue ?? internalDuration;
    const selectedOffer = resolveChoice(offers, value ?? internalValue);
    const selectedDuration = resolveChoice(selectedOffer?.durations ?? [], requestedDuration);
    // Roving tabindex: one tab stop per radio group, even when the selected item is unavailable.
    const offerTabStop = selectedOffer && isAvailable(selectedOffer) ? selectedOffer : offers.find(isAvailable);

    const selectOffer = (offer: RetentionOffer) => {
        if (offer.id === selectedOffer?.id) return;
        if (value === undefined) setInternalValue(offer.id);
        onChange?.(offer.id, resolveChoice(offer.durations ?? [], requestedDuration)?.id);
    };

    const selectDuration = (duration: RetentionOfferDuration) => {
        if (!selectedOffer || duration.id === selectedDuration?.id) return;
        if (durationValue === undefined) setInternalDuration(duration.id);
        onDurationChange?.(duration.id, selectedOffer.id);
    };

    const handleKeyDown = <T extends Choice>(
        event: KeyboardEvent<HTMLButtonElement>,
        group: 'offer' | 'duration',
        items: T[],
        currentId: string,
        onSelect: (item: T) => void,
    ) => {
        const next = getChoiceByKey(items, currentId, event.key);
        if (!next) return;
        event.preventDefault();
        onSelect(next);
        radios.current[`${group}/${next.id}`]?.focus();
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap="None"
            className={className}
            ariaLabelledBy={ariaLabelledBy}
        >
            <div
                role="radiogroup"
                aria-label={ariaLabelledBy ? undefined : ariaLabel}
                aria-labelledby={ariaLabelledBy}
                aria-disabled={!enabled || undefined}
                className={`flex w-full min-w-0 flex-col font-sans ${GAP_CLASS[gap]}`}
            >
                {offers.map((offer) => {
                    const selected = offer.id === selectedOffer?.id;
                    const offerEnabled = enabled && isAvailable(offer);
                    const durations = offer.durations ?? [];
                    const expanded = selected && durations.length > 0;
                    const durationTabStop =
                        selectedDuration && isAvailable(selectedDuration) ? selectedDuration : durations.find(isAvailable);
                    return (
                        <div
                            key={offer.id}
                            className={[
                                'w-full min-w-0 rounded-lg bg-surface-base-plate text-text-base-primary',
                                // The ring takes currentColor, the primary text colour of the plate.
                                selected && 'inset-ring',
                                !offerEnabled && 'opacity-48',
                            ]
                                .filter(Boolean)
                                .join(' ')}
                        >
                            <button
                                ref={(node) => {
                                    radios.current[`offer/${offer.id}`] = node;
                                }}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                aria-label={[
                                    offer.title,
                                    offer.badgeText,
                                    offer.text,
                                    offer.price && [offer.price, offer.pricePeriod].filter(Boolean).join(' '),
                                    offer.oldPrice && `${oldPriceAriaLabel} ${offer.oldPrice}`,
                                ]
                                    .filter(Boolean)
                                    .join(', ')}
                                tabIndex={offer.id === offerTabStop?.id ? 0 : -1}
                                disabled={!offerEnabled}
                                className={[
                                    'flex min-h-14 w-full min-w-0 cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-4 pt-4 text-left text-text-base-primary tap-highlight-transparent transition-colors duration-150 motion-reduce:transition-none disabled:cursor-default',
                                    expanded ? 'pb-3' : 'pb-4',
                                    offerEnabled && !selected && 'active:bg-surface-base-elevated',
                                    FOCUS_CLASS,
                                ]
                                    .filter(Boolean)
                                    .join(' ')}
                                onClick={() => selectOffer(offer)}
                                onKeyDown={(event) => handleKeyDown(event, 'offer', offers, offer.id, selectOffer)}
                            >
                                <span
                                    aria-hidden="true"
                                    className={[
                                        'inline-flex size-5 shrink-0 items-center justify-center rounded-full',
                                        selected
                                            ? 'bg-surface-brand-primary text-text-base-primary'
                                            : 'inset-ring text-text-base-tertiary',
                                    ].join(' ')}
                                >
                                    {selected && <SymbolIcon name="check" size={12} color="currentColor" />}
                                </span>
                                <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
                                    {offer.badgeText && (
                                        <TextBadge variant="success" size="medium" label={offer.badgeText} />
                                    )}
                                    <span className="text-body font-medium wrap-anywhere">{offer.title}</span>
                                    {offer.text && (
                                        <span className="text-caption font-regular wrap-anywhere whitespace-pre-line text-text-base-secondary">
                                            {offer.text}
                                        </span>
                                    )}
                                </span>
                                {offer.price && (
                                    <span className="flex shrink-0 flex-col items-end whitespace-nowrap">
                                        <span className="flex items-baseline gap-1">
                                            <span className="text-body-l font-bold">{offer.price}</span>
                                            {offer.pricePeriod && (
                                                <span className="text-caption font-regular text-text-base-secondary">
                                                    {offer.pricePeriod}
                                                </span>
                                            )}
                                        </span>
                                        {offer.oldPrice && (
                                            <s className="text-caption font-regular text-text-base-secondary line-through">
                                                {offer.oldPrice}
                                            </s>
                                        )}
                                    </span>
                                )}
                            </button>
                            {expanded && (
                                <div className="flex flex-col gap-3 px-4 pb-4">
                                    <div
                                        role="radiogroup"
                                        aria-label={`${offer.title}, ${durationsAriaLabel}`}
                                        className="flex w-full min-w-0 gap-2"
                                    >
                                        {durations.map((duration) => {
                                            const durationSelected = duration.id === selectedDuration?.id;
                                            const durationEnabled = offerEnabled && isAvailable(duration);
                                            return (
                                                <button
                                                    key={duration.id}
                                                    ref={(node) => {
                                                        radios.current[`duration/${duration.id}`] = node;
                                                    }}
                                                    type="button"
                                                    role="radio"
                                                    aria-checked={durationSelected}
                                                    tabIndex={duration.id === durationTabStop?.id ? 0 : -1}
                                                    disabled={!durationEnabled}
                                                    className={[
                                                        'flex min-h-12 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-md border-0 bg-surface-base-elevated px-2 py-2 text-center text-caption font-medium tap-highlight-transparent transition-transform duration-150 motion-reduce:transition-none disabled:cursor-default',
                                                        durationSelected
                                                            ? 'inset-ring text-text-base-primary'
                                                            : 'text-text-base-secondary',
                                                        durationEnabled && 'active:scale-92',
                                                        offerEnabled && !durationEnabled && 'opacity-48',
                                                        FOCUS_CLASS,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(' ')}
                                                    onClick={() => selectDuration(duration)}
                                                    onKeyDown={(event) =>
                                                        handleKeyDown(event, 'duration', durations, duration.id, selectDuration)
                                                    }
                                                >
                                                    <span className="min-w-0 wrap-anywhere">{duration.label}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                    {selectedDuration?.resultText && (
                                        <p
                                            aria-live="polite"
                                            className="m-0 text-caption font-regular wrap-anywhere text-text-base-secondary"
                                        >
                                            {selectedDuration.resultText}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </Section>
    );
};

export const candidateRetentionOfferPickerMeta = {
    offers: { label: 'Offers' },
    value: { hidden: true },
    defaultValue: { label: 'Selected offer id' },
    durationValue: { hidden: true },
    defaultDurationValue: { label: 'Selected duration id' },
    onChange: { hidden: true },
    onDurationChange: { hidden: true },
    ariaLabel: { hidden: true },
    durationsAriaLabel: { hidden: true },
    oldPriceAriaLabel: { hidden: true },
    ariaLabelledBy: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateRetentionOfferPickerProps>;

export const candidateRetentionOfferPickerVariants = [
    { name: 'Discount first', element: <CandidateRetentionOfferPicker /> },
    {
        name: 'Pause expanded',
        element: <CandidateRetentionOfferPicker defaultValue="pause" defaultDurationValue="2" />,
    },
    {
        name: 'Pause first · recommended',
        element: (
            <CandidateRetentionOfferPicker
                offers={[
                    {
                        id: 'pause',
                        title: 'Take a break',
                        text: 'No charges until you are back.',
                        badgeText: 'Recommended',
                        durations: [
                            { id: '1', label: '1\u00A0month', resultText: 'Resumes on December\u00A012' },
                            { id: '2', label: '2\u00A0months', resultText: 'Resumes on January\u00A012' },
                            { id: '3', label: '3\u00A0months', resultText: 'Resumes on February\u00A012' },
                        ],
                    },
                    {
                        id: 'discount',
                        title: '50% off for 3\u00A0months',
                        text: 'Then 399\u00A0₽ per month.',
                        price: '199\u00A0₽',
                        pricePeriod: '/mo',
                        oldPrice: '399\u00A0₽',
                    },
                ]}
            />
        ),
    },
    {
        name: 'One offer unavailable',
        element: (
            <CandidateRetentionOfferPicker
                offers={[
                    {
                        id: 'basic',
                        title: 'Switch to a cheaper plan',
                        text: 'Same films and series, on one device at a time.',
                        price: '249\u00A0₽',
                        pricePeriod: '/mo',
                    },
                    {
                        id: 'discount',
                        title: '50% off for 3\u00A0months',
                        text: 'You have already used this offer.',
                        price: '199\u00A0₽',
                        pricePeriod: '/mo',
                        oldPrice: '399\u00A0₽',
                        enabled: false,
                    },
                ]}
            />
        ),
    },
    { name: 'Disabled', element: <CandidateRetentionOfferPicker enabled={false} /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: Text; children: ReactNode }) => (
    <div className="grid min-w-0 gap-3">
        <h3 className="m-0 px-4 text-body-l font-medium text-text-base-secondary">{title}</h3>
        {children}
    </div>
);

const Preview = () => {
    const [offerId, setOfferId] = useState('pause');
    const [durationId, setDurationId] = useState('1');
    return (
        <div className="grid gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewGroup title="Default · press, focus and select">
                <CandidateRetentionOfferPicker />
            </PreviewGroup>
            <PreviewGroup title="Controlled by the page · durations expanded">
                <CandidateRetentionOfferPicker
                    value={offerId}
                    durationValue={durationId}
                    onChange={(nextOffer, nextDuration) => {
                        setOfferId(nextOffer);
                        if (nextDuration) setDurationId(nextDuration);
                    }}
                    onDurationChange={setDurationId}
                    spacingBottom={0}
                />
                <p role="status" className="m-0 px-4 text-caption font-regular text-text-base-tertiary">
                    {`Offer: ${offerId}, duration: ${durationId}`}
                </p>
            </PreviewGroup>
            <PreviewGroup title="Offer and duration unavailable">
                <CandidateRetentionOfferPicker
                    offers={[
                        {
                            id: 'pause',
                            title: 'Pause your subscription',
                            text: 'No charges during the pause.',
                            durations: [
                                { id: '1', label: '1\u00A0month', resultText: 'Resumes on December\u00A012' },
                                { id: '2', label: '2\u00A0months', resultText: 'Resumes on January\u00A012' },
                                { id: '3', label: '3\u00A0months', enabled: false },
                            ],
                        },
                        {
                            id: 'discount',
                            title: '50% off for 3\u00A0months',
                            text: 'You have already used this offer.',
                            price: '199\u00A0₽',
                            pricePeriod: '/mo',
                            oldPrice: '399\u00A0₽',
                            enabled: false,
                        },
                    ]}
                />
            </PreviewGroup>
            <PreviewGroup title="Disabled">
                <CandidateRetentionOfferPicker enabled={false} />
            </PreviewGroup>
        </div>
    );
};

export type { CandidateRetentionOfferPickerProps, RetentionOffer, RetentionOfferDuration };
export { CandidateRetentionOfferPicker };
export { Preview as CandidateRetentionOfferPickerPreview };
