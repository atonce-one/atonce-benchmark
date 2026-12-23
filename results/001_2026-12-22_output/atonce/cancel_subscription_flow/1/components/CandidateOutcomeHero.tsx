import { useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { OtherIcon } from '@ds/components/OtherIcon';
import { PaymentIcon } from '@ds/components/PaymentIcon';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type OutcomeHeroTone = 'success' | 'pause' | 'farewell';
type OutcomeHeroIcon = 'check' | 'discount' | 'pause' | 'calendar' | 'exit';

type CandidateOutcomeHeroProps = {
    tone?: OutcomeHeroTone;
    icon?: OutcomeHeroIcon;
    title?: Text;
    text?: Multiline;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: ComponentProps<typeof Section>['sidePadding'];
    background?: ComponentProps<typeof Section>['background'];
    backgroundColor?: Color;
    gap?: ComponentProps<typeof Section>['gap'];
    className?: Text;
    ariaLabelledBy?: Text;
};

const TINT_CLASS = 'before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:opacity-22';

// Success and pause reuse the subscription status tones of SubscriptionPack; farewell stays neutral.
const BACKING_CLASS: Record<OutcomeHeroTone, string> = {
    success: `${TINT_CLASS} before:bg-subscription-pack-tone-success text-text-base-primary`,
    pause: `${TINT_CLASS} before:bg-subscription-pack-tone-frozen text-text-base-primary`,
    farewell: 'bg-surface-base-plate text-text-base-secondary',
};

const TONE_ICON: Record<OutcomeHeroTone, OutcomeHeroIcon> = {
    success: 'check',
    pause: 'pause',
    farewell: 'calendar',
};

const ICONS: Record<OutcomeHeroIcon, ReactNode> = {
    check: <SymbolIcon name="success" size={40} color="currentColor" />,
    discount: <PaymentIcon name="discount" size={40} color="currentColor" />,
    pause: <SymbolIcon name="pause" size={40} color="currentColor" />,
    calendar: <OtherIcon name="date" size={40} color="currentColor" />,
    exit: <DefaultIcon name="exit" size={40} color="currentColor" />,
};

/**
 * Section. The outcome of a step at the top of a screen: a large icon on a round backing, a title and one or two lines, all centred; not an empty state, not an error and not a place for buttons.
 * Keep the actions in the pinned bottom area of the screen. Use one per screen.
 * tone is the meaning: success for an applied discount or cheaper plan, pause for a paused subscription, farewell for a calm goodbye. icon replaces the glyph of the tone.
 * Change title and text in place: the new copy is announced to screen readers.
 * Copy one of these:
 * - Discount applied — <CandidateOutcomeHero tone="success" icon="discount" title="50% off is applied" text="The next three months cost 199 ₽ each. From 14 February it is 399 ₽ a month again." />.
 * - Cheaper plan — <CandidateOutcomeHero tone="success" title="The plan is changed" text="From 14 November the subscription costs 249 ₽ a month." />.
 * - Paused — <CandidateOutcomeHero tone="pause" title="Subscription is paused" text="No charges until 14 January. Downloads and recommendations stay saved." />.
 * - Final question — <CandidateOutcomeHero tone="farewell" title="Cancel the subscription?" text="Everything stays available until 14 November. No charges after that." />.
 * - Goodbye — <CandidateOutcomeHero tone="farewell" icon="exit" title="Come back anytime" text="Recommendations and the watchlist will be waiting." />.
 * @labels ivi, section, candidate
 */
const CandidateOutcomeHero = ({
    tone = 'success',
    icon,
    title = '50% off is applied',
    text = 'The next three months cost 199 ₽ each. From 14 February it is 399 ₽ a month again.',
    spacingTop = 10,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Wide',
    className,
    ariaLabelledBy,
}: CandidateOutcomeHeroProps) => {
    const titleId = useId();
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
            <div className="flex w-full justify-center" aria-hidden="true">
                <span
                    className={[
                        'relative isolate flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full',
                        BACKING_CLASS[tone],
                    ].join(' ')}
                >
                    {ICONS[icon ?? TONE_ICON[tone]]}
                </span>
            </div>
            <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="flex w-full flex-col items-center gap-3 text-center font-sans"
            >
                <div id={titleId} className="w-fit max-w-full">
                    <BlockHeader header={title} size="title-bold-wrap" composition="plain" arrowMode="none" />
                </div>
                {text && (
                    <p className="m-0 max-w-full text-body-l font-regular wrap-anywhere whitespace-pre-line text-text-base-secondary">
                        {text}
                    </p>
                )}
            </div>
        </Section>
    );
};

export const candidateOutcomeHeroMeta = {
    tone: { label: 'Tone' },
    icon: { label: 'Icon', hideable: true },
    text: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateOutcomeHeroProps>;

export const candidateOutcomeHeroVariants = [
    {
        name: 'Success · discount',
        element: (
            <CandidateOutcomeHero
                tone="success"
                icon="discount"
                title="50% off is applied"
                text="The next three months cost 199 ₽ each. From 14 February it is 399 ₽ a month again."
            />
        ),
    },
    {
        name: 'Success · cheaper plan',
        element: (
            <CandidateOutcomeHero
                tone="success"
                title="The plan is changed"
                text="From 14 November the subscription costs 249 ₽ a month."
            />
        ),
    },
    {
        name: 'Pause',
        element: (
            <CandidateOutcomeHero
                tone="pause"
                title="Subscription is paused"
                text="No charges until 14 January. Downloads and recommendations stay saved."
            />
        ),
    },
    {
        name: 'Farewell · final question',
        element: (
            <CandidateOutcomeHero
                tone="farewell"
                title="Cancel the subscription?"
                text="Everything stays available until 14 November. No charges after that."
            />
        ),
    },
    {
        name: 'Farewell · come back',
        element: (
            <CandidateOutcomeHero
                tone="farewell"
                icon="exit"
                title="Come back anytime"
                text="Recommendations and the watchlist will be waiting."
            />
        ),
    },
    {
        name: 'Long title',
        element: (
            <CandidateOutcomeHero
                tone="pause"
                title="Subscription is paused for two months, until 14 January"
                text="It resumes on its own at 399 ₽ a month."
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewSample = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="grid gap-3">
        <h3 className="m-0 px-4 text-body-l font-medium text-text-base-secondary">{label}</h3>
        {children}
    </div>
);

const Preview = () => {
    const [cancelled, setCancelled] = useState(false);
    return (
        <div className="grid gap-8 bg-surface-base-page font-sans text-text-base-primary">
            {candidateOutcomeHeroVariants.map(({ name, element }) => (
                <PreviewSample key={name} label={name}>
                    {element}
                </PreviewSample>
            ))}
            <PreviewSample label="Title only">
                <CandidateOutcomeHero tone="success" title="Subscription is active again" text="" />
            </PreviewSample>
            <PreviewSample label="Copy changes in place">
                <CandidateOutcomeHero
                    tone="farewell"
                    icon={cancelled ? 'exit' : 'calendar'}
                    title={cancelled ? 'Come back anytime' : 'Cancel the subscription?'}
                    text={
                        cancelled
                            ? 'The subscription is cancelled. Everything stays available until 14 November.'
                            : 'Everything stays available until 14 November. No charges after that.'
                    }
                />
                <div className="flex justify-center p-6">
                    <Button
                        style="secondaryOverlay"
                        size={40}
                        iconMode="noIcon"
                        label={cancelled ? 'Show the question' : 'Cancel anyway'}
                        onClick={() => setCancelled(!cancelled)}
                    />
                </div>
            </PreviewSample>
        </div>
    );
};

export type { CandidateOutcomeHeroProps };
export { CandidateOutcomeHero };
export { Preview as CandidateOutcomeHeroPreview };
