import { useState } from 'react';
import type { ReactNode } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { OtherIcon } from '@ds/components/OtherIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { SimpleTile } from '@ds/components/SimpleTile';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TextBadge } from '@ds/components/TextBadge';
import type { ComponentVariants, Multiline, PropMeta, Text } from '@ds/components/types';

type RetentionOfferVariant = 'regular' | 'featured';

type CandidateRetentionOfferCardProps = {
    value: Text;
    title: Text;
    variant?: RetentionOfferVariant;
    leadingView?: ReactNode;
    badge?: Text;
    price?: Text;
    period?: Text;
    oldPrice?: Text;
    terms?: Multiline;
    selected?: boolean;
    enabled?: boolean;
    state?: 'idle' | 'pressed';
    expandedView?: ReactNode;
    name?: Text;
    ariaLabel?: Text;
    onChange?: (value: string) => void;
};

const TITLE_SIZE = {
    regular: 'subtitle-bold-wrap',
    featured: 'title-bold-wrap',
} as const;

const BADGE_VARIANT = {
    regular: 'plate',
    featured: 'brand',
} as const;

const LEADING_CLASS: Record<RetentionOfferVariant, string> = {
    regular: 'text-text-base-primary',
    featured: 'text-text-brand-primary',
};

const DETAIL_CLASS: Record<RetentionOfferVariant, string> = {
    regular: 'text-caption',
    featured: 'text-body',
};

const IDLE_RING_CLASS: Record<RetentionOfferVariant, string> = {
    regular: '',
    featured: 'inset-ring inset-ring-border-overlay-medium',
};

/**
 * Part, not a section. One full-width selectable retention offer with a title, an optional price and a round selection mark; not a tariff tile and not a reason row.
 * Stack several in one Section with the same name; the page holds the selected value. Do not replace it with SubscriptionPack, CheckOption or Widget.
 * Leave price out for a pause. expandedView is drawn only while the card is selected, outside the selection control.
 * Copy one of these:
 * - Featured · selected — <CandidateRetentionOfferCard variant="featured" value="discount" title="50% off for 3 months" badge="Best match" price="199 ₽" period="per month" oldPrice="399 ₽" terms="Then 399 ₽ per month, cancel anytime" leadingView={<PaymentIcon name="discount" size={20} color="currentColor" />} selected />.
 * - Regular · idle — <CandidateRetentionOfferCard value="cheaper-plan" title="Switch to the yearly plan" price="249 ₽" period="per month" terms="2 990 ₽ billed once a year" leadingView={<PaymentIcon name="sale" size={20} color="currentColor" />} />.
 * - Pause · no price — <CandidateRetentionOfferCard value="pause" title="Pause your subscription" terms="No charges while it is paused" leadingView={<OtherIcon name="snowflake" size={20} color="currentColor" />} />.
 * @labels ivi, component, candidate
 */
const CandidateRetentionOfferCard = ({
    value,
    title,
    variant = 'regular',
    leadingView,
    badge,
    price,
    period,
    oldPrice,
    terms,
    selected = false,
    enabled = true,
    state = 'idle',
    expandedView,
    name = 'retention-offer',
    ariaLabel,
    onChange,
}: CandidateRetentionOfferCardProps) => {
    const accessibleName =
        ariaLabel ??
        [title, badge, price && [price, period].filter(Boolean).join(' '), price && oldPrice && `was ${oldPrice}`, terms]
            .filter(Boolean)
            .join(', ');
    const showExpanded = selected && enabled && Boolean(expandedView);

    return (
        <div
            className={[
                'w-full rounded-lg bg-surface-base-plate font-sans text-text-base-primary',
                selected ? 'inset-ring-2 inset-ring-surface-brand-primary' : IDLE_RING_CLASS[variant],
                enabled ? '' : 'opacity-48',
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <div
                className={[
                    'relative transition-opacity duration-150 motion-reduce:transition-none',
                    enabled ? 'active:opacity-72' : '',
                    enabled && state === 'pressed' ? 'opacity-72' : '',
                ]
                    .filter(Boolean)
                    .join(' ')}
            >
                {/* The native radio covers only the main part, so arrow keys work and expandedView stays independent. */}
                <input
                    type="radio"
                    name={name}
                    value={value}
                    checked={selected}
                    disabled={!enabled}
                    aria-label={accessibleName}
                    onChange={() => onChange?.(value)}
                    className="absolute inset-0 z-1 m-0 size-full cursor-pointer appearance-none rounded-lg border-0 bg-transparent tap-highlight-transparent focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-text-base-primary disabled:cursor-default"
                />
                <div aria-hidden="true" className="flex items-start gap-3 p-4">
                    {leadingView ? (
                        <span
                            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-base-elevated ${LEADING_CLASS[variant]}`}
                        >
                            {leadingView}
                        </span>
                    ) : null}
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
                        {badge ? <TextBadge variant={BADGE_VARIANT[variant]} size="medium" label={badge} /> : null}
                        <div className="w-full min-w-0">
                            <BlockHeader header={title} size={TITLE_SIZE[variant]} composition="plain" arrowMode="none" />
                        </div>
                        {price ? (
                            <div className="flex max-w-full flex-wrap items-baseline gap-x-1.5">
                                <span className="text-body-l font-bold whitespace-nowrap text-text-base-primary">{price}</span>
                                {period ? (
                                    <span className={`font-regular text-text-base-secondary ${DETAIL_CLASS[variant]}`}>{period}</span>
                                ) : null}
                                {oldPrice ? (
                                    <s className={`font-regular whitespace-nowrap text-text-base-tertiary line-through ${DETAIL_CLASS[variant]}`}>
                                        {oldPrice}
                                    </s>
                                ) : null}
                            </div>
                        ) : null}
                        {terms ? (
                            <span className={`font-regular wrap-anywhere text-text-base-secondary ${DETAIL_CLASS[variant]}`}>{terms}</span>
                        ) : null}
                    </div>
                    <span
                        className={[
                            'inline-flex size-6 shrink-0 items-center justify-center rounded-full text-text-base-primary',
                            selected
                                ? 'bg-surface-brand-primary'
                                : 'bg-surface-base-elevated inset-ring inset-ring-border-overlay-medium',
                        ].join(' ')}
                    >
                        {selected ? <SymbolIcon name="check" size={12} color="currentColor" /> : null}
                    </span>
                </div>
            </div>
            {showExpanded ? (
                <div role="group" aria-label={title} className="px-4 pb-4">
                    <div className="border-t border-border-overlay-medium pt-4">{expandedView}</div>
                </div>
            ) : null}
        </div>
    );
};

export const candidateRetentionOfferCardMeta = {
    value: { hidden: true },
    leadingView: { hidden: true },
    badge: { hideable: true },
    price: { hideable: true },
    period: { hideable: true },
    oldPrice: { hideable: true, label: 'Old price' },
    terms: { hideable: true },
    expandedView: { hidden: true },
    name: { hidden: true },
    ariaLabel: { hidden: true },
    onChange: { hidden: true },
} satisfies PropMeta<CandidateRetentionOfferCardProps>;

export const candidateRetentionOfferCardVariants = [
    {
        name: 'Featured · selected',
        element: (
            <CandidateRetentionOfferCard
                variant="featured"
                value="discount"
                title="50% off for 3 months"
                badge="Best match"
                price="199 ₽"
                period="per month"
                oldPrice="399 ₽"
                terms="Then 399 ₽ per month, cancel anytime"
                leadingView={<PaymentIcon name="discount" size={20} color="currentColor" />}
                selected
            />
        ),
    },
    {
        name: 'Featured · idle',
        element: (
            <CandidateRetentionOfferCard
                variant="featured"
                value="discount"
                title="50% off for 3 months"
                badge="Best match"
                price="199 ₽"
                period="per month"
                oldPrice="399 ₽"
                terms="Then 399 ₽ per month, cancel anytime"
                leadingView={<PaymentIcon name="discount" size={20} color="currentColor" />}
            />
        ),
    },
    {
        name: 'Regular · idle',
        element: (
            <CandidateRetentionOfferCard
                value="cheaper-plan"
                title="Switch to the yearly plan"
                price="249 ₽"
                period="per month"
                terms="2 990 ₽ billed once a year"
                leadingView={<PaymentIcon name="sale" size={20} color="currentColor" />}
            />
        ),
    },
    {
        name: 'Pause · selected with length',
        element: (
            <CandidateRetentionOfferCard
                value="pause"
                title="Pause your subscription"
                terms="No charges while it is paused"
                leadingView={<OtherIcon name="snowflake" size={20} color="currentColor" />}
                selected
                expandedView={
                    <div className="flex flex-wrap gap-2">
                        <SimpleTile label="1 month" showIcon={false} />
                        <SimpleTile label="2 months" status="selected" showIcon={false} />
                        <SimpleTile label="3 months" showIcon={false} />
                    </div>
                }
            />
        ),
    },
    {
        name: 'Pressed',
        element: (
            <CandidateRetentionOfferCard
                value="cheaper-plan"
                title="Switch to the yearly plan"
                price="249 ₽"
                period="per month"
                terms="2 990 ₽ billed once a year"
                state="pressed"
            />
        ),
    },
    {
        name: 'Disabled',
        element: (
            <CandidateRetentionOfferCard
                value="discount"
                title="50% off for 3 months"
                price="199 ₽"
                period="per month"
                oldPrice="399 ₽"
                terms="You have already used this offer"
                leadingView={<PaymentIcon name="discount" size={20} color="currentColor" />}
                enabled={false}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_PAUSE_LENGTHS = ['1 month', '2 months', '3 months'];

const PreviewGroup = ({ title, children }: { title: Text; children: ReactNode }) => (
    <section className="grid gap-3">
        <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{title}</h3>
        {children}
    </section>
);

const Preview = () => {
    const [offer, setOffer] = useState('discount');
    const [pauseLength, setPauseLength] = useState('2 months');
    return (
        <div className="grid gap-8 bg-surface-base-page p-4 font-sans text-text-base-primary">
            <PreviewGroup title="Single choice">
                <CandidateRetentionOfferCard
                    name="preview-choice"
                    variant="featured"
                    value="discount"
                    title="50% off for 3 months"
                    badge="Best match"
                    price="199 ₽"
                    period="per month"
                    oldPrice="399 ₽"
                    terms="Then 399 ₽ per month, cancel anytime"
                    leadingView={<PaymentIcon name="discount" size={20} color="currentColor" />}
                    selected={offer === 'discount'}
                    onChange={setOffer}
                />
                <CandidateRetentionOfferCard
                    name="preview-choice"
                    value="cheaper-plan"
                    title="Switch to the yearly plan"
                    price="249 ₽"
                    period="per month"
                    terms="2 990 ₽ billed once a year"
                    leadingView={<PaymentIcon name="sale" size={20} color="currentColor" />}
                    selected={offer === 'cheaper-plan'}
                    onChange={setOffer}
                />
                <CandidateRetentionOfferCard
                    name="preview-choice"
                    value="pause"
                    title="Pause your subscription"
                    terms="No charges while it is paused"
                    leadingView={<OtherIcon name="snowflake" size={20} color="currentColor" />}
                    selected={offer === 'pause'}
                    onChange={setOffer}
                    expandedView={
                        <div className="flex flex-wrap gap-2">
                            {PREVIEW_PAUSE_LENGTHS.map((length) => (
                                <SimpleTile
                                    key={length}
                                    label={length}
                                    showIcon={false}
                                    status={pauseLength === length ? 'selected' : 'idle'}
                                    onClick={() => setPauseLength(length)}
                                />
                            ))}
                        </div>
                    }
                />
            </PreviewGroup>
            <PreviewGroup title="Pause · selected with length">
                <CandidateRetentionOfferCard
                    name="preview-pause"
                    variant="featured"
                    value="pause"
                    title="Pause your subscription"
                    badge="Best match"
                    terms="No charges while it is paused"
                    leadingView={<OtherIcon name="snowflake" size={20} color="currentColor" />}
                    selected
                    expandedView={
                        <div className="flex flex-wrap gap-2">
                            {PREVIEW_PAUSE_LENGTHS.map((length) => (
                                <SimpleTile
                                    key={length}
                                    label={length}
                                    showIcon={false}
                                    status={pauseLength === length ? 'selected' : 'idle'}
                                    onClick={() => setPauseLength(length)}
                                />
                            ))}
                        </div>
                    }
                />
            </PreviewGroup>
            <PreviewGroup title="Pressed">
                <CandidateRetentionOfferCard
                    name="preview-pressed"
                    value="cheaper-plan"
                    title="Switch to the yearly plan"
                    price="249 ₽"
                    period="per month"
                    terms="2 990 ₽ billed once a year"
                    state="pressed"
                />
            </PreviewGroup>
            <PreviewGroup title="Disabled">
                <CandidateRetentionOfferCard
                    name="preview-disabled"
                    value="discount"
                    title="50% off for 3 months"
                    price="199 ₽"
                    period="per month"
                    oldPrice="399 ₽"
                    terms="You have already used this offer"
                    leadingView={<PaymentIcon name="discount" size={20} color="currentColor" />}
                    enabled={false}
                />
            </PreviewGroup>
        </div>
    );
};

export type { CandidateRetentionOfferCardProps };
export { CandidateRetentionOfferCard };
export { Preview as CandidateRetentionOfferCardPreview };
