import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type RetentionOfferChoice = {
    id: Text;
    label: Text;
    price?: Text;
    period?: Text;
    oldPrice?: Text;
    terms?: Multiline;
    buttonLabel?: Text;
};

type CandidateRetentionOfferProps = {
    reasonLabel?: Text;
    title?: Text;
    text?: Multiline;
    price?: Text;
    period?: Text;
    oldPrice?: Text;
    choices?: RetentionOfferChoice[];
    value?: Text;
    defaultValue?: Text;
    choicesAriaLabel?: Text;
    buttonLabel?: Text;
    terms?: Multiline;
    enabled?: boolean;
    inProgress?: boolean;
    onChange?: (id: string) => void;
    onAccept?: (id?: string) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const CHOICE_STYLE: Record<'selected' | 'unselected', ComponentProps<typeof Button>['style']> = {
    selected: 'white',
    unselected: 'secondaryOverlay',
};

/**
 * Section. One prominent retention offer on a plate: reason label, large headline, price line, optional row of two or three choices, primary accept button and terms; not a tariff rail and not a small promo plate.
 * One per screen, as the lead block. Exactly one choice is always selected; it drives the price line, the terms and the button label. For several full tariffs use SubscriptionPlanPicker, for a secondary offer use Widget.
 * Copy one of these:
 * - Discount — <CandidateRetentionOffer reasonLabel="Because it's too expensive" title="50% off for 3 months" text="Keep every film and series for half the price." price="199 ₽" period="per month" oldPrice="399 ₽" buttonLabel="Get 50% off" terms="From 28 February, 399 ₽ per month. Cancel anytime." />.
 * - Cheaper plan — <CandidateRetentionOffer reasonLabel="Because it's too expensive" title="Switch to a lighter plan" text="The same catalogue on one device, in Full HD." price="249 ₽" period="per month" oldPrice="399 ₽" buttonLabel="Switch for 249 ₽" terms="The new price starts on 30 November. Cancel anytime." />.
 * - Pause with choices — <CandidateRetentionOffer reasonLabel="Because there's nothing to watch" title="Take a break for free" text="Your downloads list and recommendations will wait for you." price="0 ₽" period="during the pause" choicesAriaLabel="Pause length" defaultValue="2" choices={[{ id: '1', label: '1 month', buttonLabel: 'Pause for 1 month', terms: 'Charges resume on 30 December, 399 ₽ per month.' }, { id: '2', label: '2 months', buttonLabel: 'Pause for 2 months', terms: 'Charges resume on 30 January, 399 ₽ per month.' }, { id: '3', label: '3 months', buttonLabel: 'Pause for 3 months', terms: 'Charges resume on 28 February, 399 ₽ per month.' }]} />.
 * @labels ivi, section, candidate
 */
const CandidateRetentionOffer = ({
    reasonLabel,
    title = '50% off for 3 months',
    text = 'Keep every film and series for half the price.',
    price = '199\u00a0₽',
    period = 'per month',
    oldPrice,
    choices = [],
    value,
    defaultValue,
    choicesAriaLabel = 'Offer options',
    buttonLabel = 'Accept the offer',
    terms = 'Cancel anytime.',
    enabled = true,
    inProgress = false,
    onChange,
    onAccept,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Medium',
    className,
    ariaLabelledBy,
}: CandidateRetentionOfferProps) => {
    const titleId = useId();
    const [localValue, setLocalValue] = useState(defaultValue);
    const requestedId = value ?? localValue;
    const selected = choices.find((choice) => choice.id === requestedId) ?? choices[0];
    const blocked = !enabled || inProgress;

    const shownPrice = selected?.price ?? price;
    const shownPeriod = selected?.period ?? period;
    const shownOldPrice = selected?.oldPrice ?? oldPrice;
    const shownTerms = selected?.terms ?? terms;
    const shownButtonLabel = selected?.buttonLabel ?? buttonLabel;

    const select = (id: string) => {
        if (blocked || id === selected?.id) return;
        if (value === undefined) setLocalValue(id);
        onChange?.(id);
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? titleId}
        >
            <div
                className="flex flex-col gap-6 rounded-lg bg-surface-base-plate p-4 font-sans text-text-base-primary"
                aria-busy={inProgress || undefined}
            >
                <div className="flex flex-col gap-3">
                    {reasonLabel && (
                        <div className="flex">
                            <TextBadge variant="plate" size="large" label={reasonLabel} />
                        </div>
                    )}
                    <div className="flex flex-col gap-2">
                        <h2 id={titleId} className="text-title-l font-bold">
                            {title}
                        </h2>
                        {text && (
                            <p className="whitespace-pre-line text-body font-regular text-text-base-secondary">{text}</p>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    {shownPrice && (
                        <p className="flex flex-wrap items-baseline gap-2" aria-live="polite">
                            <span className="text-title-s font-bold">{shownPrice}</span>
                            {shownPeriod && <span className="text-body text-text-base-secondary">{shownPeriod}</span>}
                            {shownOldPrice && <s className="text-body text-text-base-tertiary">{shownOldPrice}</s>}
                        </p>
                    )}
                    {choices.length > 0 && (
                        <div className="flex gap-2" role="group" aria-label={choicesAriaLabel}>
                            {choices.map((choice) => {
                                const isSelected = choice.id === selected?.id;
                                return (
                                    <div key={choice.id} className="min-w-0 flex-1">
                                        <Button
                                            style={CHOICE_STYLE[isSelected ? 'selected' : 'unselected']}
                                            size={48}
                                            paddingX="narrow"
                                            fullWidth
                                            ariaPressed={isSelected}
                                            disabled={blocked}
                                            onClick={() => select(choice.id)}
                                            label={choice.label}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-3">
                    <Button
                        style="primary"
                        size={56}
                        fullWidth
                        disabled={blocked}
                        iconMode={inProgress ? 'withLoader' : 'noIcon'}
                        onClick={() => {
                            if (!blocked) onAccept?.(selected?.id);
                        }}
                        label={shownButtonLabel}
                    />
                    {shownTerms && (
                        <p className="whitespace-pre-line text-caption text-text-base-secondary" aria-live="polite">
                            {shownTerms}
                        </p>
                    )}
                </div>
            </div>
        </Section>
    );
};

export const candidateRetentionOfferMeta = {
    reasonLabel: { hideable: true, label: 'Reason' },
    text: { hideable: true },
    oldPrice: { hideable: true, label: 'Previous price' },
    choices: { hideable: true },
    value: { label: 'Selected choice' },
    terms: { hideable: true },
    defaultValue: { hidden: true },
    choicesAriaLabel: { hidden: true },
    onChange: { hidden: true },
    onAccept: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRetentionOfferProps>;

export const candidateRetentionOfferVariants = [
    {
        name: 'Discount',
        element: (
            <CandidateRetentionOffer
                reasonLabel="Because it's too expensive"
                title="50% off for 3 months"
                text="Keep every film and series for half the price."
                price="199&nbsp;₽"
                period="per month"
                oldPrice="399&nbsp;₽"
                buttonLabel="Get 50% off"
                terms="From 28&nbsp;February, 399&nbsp;₽ per month. Cancel anytime."
            />
        ),
    },
    {
        name: 'Cheaper plan',
        element: (
            <CandidateRetentionOffer
                reasonLabel="Because it's too expensive"
                title="Switch to a lighter plan"
                text="The same catalogue on one device, in Full HD."
                price="249&nbsp;₽"
                period="per month"
                oldPrice="399&nbsp;₽"
                buttonLabel="Switch for 249&nbsp;₽"
                terms="The new price starts on 30&nbsp;November. Cancel anytime."
            />
        ),
    },
    {
        name: 'Pause · three choices',
        element: (
            <CandidateRetentionOffer
                reasonLabel="Because there's nothing to watch"
                title="Take a break for free"
                text="Your downloads list and recommendations will wait for you."
                price="0&nbsp;₽"
                period="during the pause"
                choicesAriaLabel="Pause length"
                defaultValue="2"
                choices={[
                    { id: '1', label: '1\u00a0month', buttonLabel: 'Pause for 1\u00a0month', terms: 'Charges resume on 30\u00a0December, 399\u00a0₽ per month.' },
                    { id: '2', label: '2\u00a0months', buttonLabel: 'Pause for 2\u00a0months', terms: 'Charges resume on 30\u00a0January, 399\u00a0₽ per month.' },
                    { id: '3', label: '3\u00a0months', buttonLabel: 'Pause for 3\u00a0months', terms: 'Charges resume on 28\u00a0February, 399\u00a0₽ per month.' },
                ]}
            />
        ),
    },
    {
        name: 'Discount · two choices',
        element: (
            <CandidateRetentionOffer
                reasonLabel="Because it's too expensive"
                title="Choose your discount"
                text="A bigger one for a season, or a smaller one for the whole year."
                oldPrice="399&nbsp;₽"
                choicesAriaLabel="Discount length"
                choices={[
                    { id: 'season', label: '3\u00a0months', price: '199\u00a0₽', buttonLabel: 'Get 3\u00a0months at 199\u00a0₽', terms: 'From 28\u00a0February, 399\u00a0₽ per month. Cancel anytime.' },
                    { id: 'year', label: '1\u00a0year', price: '299\u00a0₽', buttonLabel: 'Get a year at 299\u00a0₽', terms: 'From 30\u00a0November next year, 399\u00a0₽ per month. Cancel anytime.' },
                ]}
            />
        ),
    },
    {
        name: 'Loading',
        element: (
            <CandidateRetentionOffer
                reasonLabel="Because it's too expensive"
                title="50% off for 3 months"
                text="Keep every film and series for half the price."
                price="199&nbsp;₽"
                period="per month"
                oldPrice="399&nbsp;₽"
                buttonLabel="Get 50% off"
                terms="From 28&nbsp;February, 399&nbsp;₽ per month. Cancel anytime."
                inProgress
            />
        ),
    },
    {
        name: 'Disabled',
        element: (
            <CandidateRetentionOffer
                reasonLabel="Because it's too expensive"
                title="50% off for 3 months"
                text="Keep every film and series for half the price."
                price="199&nbsp;₽"
                period="per month"
                oldPrice="399&nbsp;₽"
                buttonLabel="Discount already used"
                terms="It can be used once a year."
                enabled={false}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_PAUSE: RetentionOfferChoice[] = [
    { id: '1', label: '1\u00a0month', buttonLabel: 'Pause for 1\u00a0month', terms: 'Charges resume on 30\u00a0December, 399\u00a0₽ per month.' },
    { id: '2', label: '2\u00a0months', buttonLabel: 'Pause for 2\u00a0months', terms: 'Charges resume on 30\u00a0January, 399\u00a0₽ per month.' },
    { id: '3', label: '3\u00a0months', buttonLabel: 'Pause for 3\u00a0months', terms: 'Charges resume on 28\u00a0February, 399\u00a0₽ per month.' },
];

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <h3 className="px-4 text-callout font-medium text-text-base-tertiary">{label}</h3>
        {children}
    </div>
);

const Preview = () => {
    const [pause, setPause] = useState('2');
    const [accepted, setAccepted] = useState('');
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <PreviewGroup label="Discount">
                <CandidateRetentionOffer
                    reasonLabel="Because it's too expensive"
                    oldPrice="399&nbsp;₽"
                    buttonLabel="Get 50% off"
                    terms="From 28&nbsp;February, 399&nbsp;₽ per month. Cancel anytime."
                />
            </PreviewGroup>
            <PreviewGroup label="Pause · controlled choice">
                <CandidateRetentionOffer
                    reasonLabel="Because there's nothing to watch"
                    title="Take a break for free"
                    text="Your downloads list and recommendations will wait for you."
                    price="0&nbsp;₽"
                    period="during the pause"
                    choicesAriaLabel="Pause length"
                    choices={PREVIEW_PAUSE}
                    value={pause}
                    onChange={setPause}
                    onAccept={(id) => setAccepted(id ?? '')}
                />
                <p role="status" className="px-4 text-callout text-text-base-secondary">
                    {accepted ? `Accepted: ${accepted}` : `Selected: ${pause}`}
                </p>
            </PreviewGroup>
            <PreviewGroup label="Cheaper plan">
                <CandidateRetentionOffer
                    reasonLabel="Because it's too expensive"
                    title="Switch to a lighter plan"
                    text="The same catalogue on one device, in Full HD."
                    price="249&nbsp;₽"
                    oldPrice="399&nbsp;₽"
                    buttonLabel="Switch for 249&nbsp;₽"
                    terms="The new price starts on 30&nbsp;November. Cancel anytime."
                />
            </PreviewGroup>
            <PreviewGroup label="Loading">
                <CandidateRetentionOffer
                    title="Take a break for free"
                    text="Your downloads list and recommendations will wait for you."
                    price="0&nbsp;₽"
                    period="during the pause"
                    choicesAriaLabel="Pause length"
                    choices={PREVIEW_PAUSE}
                    inProgress
                />
            </PreviewGroup>
            <PreviewGroup label="Disabled">
                <CandidateRetentionOffer
                    oldPrice="399&nbsp;₽"
                    buttonLabel="Discount already used"
                    terms="It can be used once a year."
                    enabled={false}
                />
            </PreviewGroup>
        </div>
    );
};

export { CandidateRetentionOffer };
export { Preview as CandidateRetentionOfferPreview };
