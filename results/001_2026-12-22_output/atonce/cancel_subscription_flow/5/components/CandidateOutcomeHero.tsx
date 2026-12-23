import type { ReactNode } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { OtherIcon } from '@ds/components/OtherIcon';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type OutcomeTone = 'success' | 'paused' | 'farewell';

type CandidateOutcomeHeroProps = {
    tone?: OutcomeTone;
    title?: Text;
    text?: Multiline;
    dateText?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

// The hue comes from TextBadge: its text appearance publishes the colour that the glyph and the plate inherit.
const TONE_HUE: Record<OutcomeTone, 'success' | 'info' | 'plate'> = {
    success: 'success',
    paused: 'info',
    farewell: 'plate',
};

const TONE_GLYPH: Record<OutcomeTone, ReactNode> = {
    success: <SymbolIcon name="success" size={40} color="currentColor" />,
    paused: <SymbolIcon name="pause" size={40} color="currentColor" />,
    farewell: <DefaultIcon name="exit" size={40} color="currentColor" />,
};

/**
 * Section. The centred outcome of a subscription action: a status glyph on a round tinted plate, a page heading, a text and an optional date line; not an empty state, not an error and not the poster hero.
 * Put it at the top of a result screen, under the bar, with rows or buttons in the sections below. It has no buttons of its own.
 * tone sets the glyph and the tint: success is a green tick, paused is a blue pause, farewell is a calm grey exit.
 * Omit dateText when there is no date. When the page changes state, change the props of the same instance, so the new message is announced.
 * The round plate is a raw SVG circle, because no component draws a tinted plate.
 * Copy one of these:
 * - Discount applied — <CandidateOutcomeHero tone="success" title="Your 50% discount is on" text="You pay 199 ₽ per month for the next 3 months, then 399 ₽ per month." dateText="Next payment 12 June" />.
 * - Subscription paused — <CandidateOutcomeHero tone="paused" title="Your subscription is paused" text="No payments during the break. Your downloads and recommendations will be waiting." dateText="Resumes 12 August" />.
 * - Farewell — <CandidateOutcomeHero tone="farewell" title="Your subscription is cancelled" text="Keep watching until your access ends. Come back anytime." dateText="Access until 12 June" />.
 * @labels ivi, section, candidate
 */
const CandidateOutcomeHero = ({
    tone = 'success',
    title = 'Your 50% discount is on',
    text = 'You pay 199\u00a0₽ per month for the next 3\u00a0months, then 399\u00a0₽ per month.',
    dateText,
    spacingTop = 10,
    spacingBottom = 10,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateOutcomeHeroProps) => (
    <Section
        spacingTop={spacingTop}
        spacingBottom={spacingBottom}
        sidePadding={sidePadding}
        background={background}
        backgroundColor={backgroundColor}
        gap={gap}
        className={className}
        ariaLabelledBy={ariaLabelledBy}
    >
        <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="flex w-full flex-col items-center gap-6 px-2 text-center"
        >
            <TextBadge
                appearance="text"
                variant={TONE_HUE[tone]}
                label=""
                icon={
                    <span className="relative flex size-20 items-center justify-center">
                        <svg viewBox="0 0 80 80" className="absolute inset-0 size-full" focusable="false">
                            <circle cx="40" cy="40" r="40" fill="currentColor" fillOpacity={0.16} />
                        </svg>
                        <span className="relative flex">{TONE_GLYPH[tone]}</span>
                    </span>
                }
            />
            <div className="flex w-full flex-col items-center gap-3">
                {/* BlockHeader fills its parent and starts at the left, so the wrapper shrinks to the title and is centred by the column. */}
                <div className="max-w-full">
                    <BlockHeader header={title} size="page" />
                </div>
                {text && <p className="m-0 max-w-full font-sans text-body text-text-base-secondary">{text}</p>}
            </div>
            {dateText && (
                <TextBadge
                    variant="plate"
                    size="large"
                    icon={<OtherIcon name="date" size={16} color="currentColor" />}
                    label={dateText}
                />
            )}
        </div>
    </Section>
);

export const candidateOutcomeHeroMeta = {
    dateText: { label: 'Date line', hideable: true },
    backgroundColor: { hideable: true },
    gap: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateOutcomeHeroProps>;

export const candidateOutcomeHeroVariants = [
    {
        name: 'Discount applied',
        element: (
            <CandidateOutcomeHero
                tone="success"
                title="Your 50% discount is on"
                text={'You pay 199\u00a0₽ per month for the next 3\u00a0months, then 399\u00a0₽ per month.'}
                dateText={'Next payment 12\u00a0June'}
            />
        ),
    },
    {
        name: 'Cheaper plan · no date',
        element: (
            <CandidateOutcomeHero
                tone="success"
                title="You are on the cheaper plan"
                text={'It costs 199\u00a0₽ per month. Your downloads and recommendations stay with you.'}
            />
        ),
    },
    {
        name: 'Subscription paused',
        element: (
            <CandidateOutcomeHero
                tone="paused"
                title="Your subscription is paused"
                text="No payments during the break. Your downloads and recommendations will be waiting."
                dateText={'Resumes 12\u00a0August'}
            />
        ),
    },
    {
        name: 'Farewell · before confirmation',
        element: (
            <CandidateOutcomeHero
                tone="farewell"
                title="Cancel your subscription?"
                text="You can keep watching everything until the end of the paid period."
                dateText={'Access until 12\u00a0June'}
            />
        ),
    },
    {
        name: 'Farewell · cancelled',
        element: (
            <CandidateOutcomeHero
                tone="farewell"
                title="Your subscription is cancelled"
                text="Keep watching until your access ends. Come back anytime, your recommendations will be here."
                dateText={'Access until 12\u00a0June'}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="px-4 font-sans text-callout leading-preview-label font-medium text-text-base-secondary">
            {label}
        </span>
        {children}
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page py-6">
        <PreviewGroup label="Success">
            <CandidateOutcomeHero dateText={'Next payment 12\u00a0June'} />
        </PreviewGroup>
        <PreviewGroup label="Success · no date line">
            <CandidateOutcomeHero
                title="You are on the cheaper plan"
                text={'It costs 199\u00a0₽ per month. Your downloads and recommendations stay with you.'}
            />
        </PreviewGroup>
        <PreviewGroup label="Paused">
            <CandidateOutcomeHero
                tone="paused"
                title="Your subscription is paused"
                text="No payments during the break. Your downloads and recommendations will be waiting."
                dateText={'Resumes 12\u00a0August'}
            />
        </PreviewGroup>
        <PreviewGroup label="Farewell · before confirmation">
            <CandidateOutcomeHero
                tone="farewell"
                title="Cancel your subscription?"
                text="You can keep watching everything until the end of the paid period."
                dateText={'Access until 12\u00a0June'}
            />
        </PreviewGroup>
        <PreviewGroup label="Farewell · cancelled">
            <CandidateOutcomeHero
                tone="farewell"
                title="Your subscription is cancelled"
                text="Keep watching until your access ends. Come back anytime, your recommendations will be here."
                dateText={'Access until 12\u00a0June'}
            />
        </PreviewGroup>
    </div>
);

export { CandidateOutcomeHero };
export { Preview as CandidateOutcomeHeroPreview };
