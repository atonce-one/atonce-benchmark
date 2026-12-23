import { useEffect, useId, useState } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type OutcomeTone = 'success' | 'paused' | 'neutral';
type OutcomeIconName = ComponentProps<typeof SymbolIcon>['name'];

type CandidateOutcomeHeroProps = {
    tone?: OutcomeTone;
    icon?: OutcomeIconName;
    title?: Text;
    text?: Multiline;
    factLabel?: Text;
    factValue?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const TONE_ICON: Record<OutcomeTone, OutcomeIconName> = {
    success: 'success',
    paused: 'pause',
    neutral: 'success',
};

const TONE_COPY: Record<OutcomeTone, { title: Text; text: Multiline }> = {
    success: {
        title: 'Your discount is on',
        text: 'Your subscription continues as usual, now at a\u00A0lower price.',
    },
    paused: {
        title: 'Subscription paused',
        text: 'No charges during the pause. Your history and favourites stay right here.',
    },
    neutral: {
        title: 'Subscription cancelled',
        text: 'Thank you for watching with us. Come back anytime, your favourites will be waiting.',
    },
};

const PLATE_TINT_CLASS: Record<OutcomeTone, string> = {
    success: 'bg-surface-success-primary opacity-32',
    paused: 'bg-surface-base-plate',
    neutral: 'bg-surface-base-plate',
};

const ICON_CLASS: Record<OutcomeTone, string> = {
    success: 'text-text-base-primary',
    paused: 'text-text-base-primary',
    neutral: 'text-text-base-secondary',
};

/**
 * Section. A centred result of a finished action: a status icon in a round plate, a headline, a short message and an optional date or price; not an empty state and not an offer card.
 * It has no buttons: actions live in the bottom Sticky of the screen. Use one per screen. Do not replace it with EmptyState or Widget.
 * tone is the outcome: success for an applied discount or plan, paused for a subscription pause, neutral for a completed cancellation.
 * Copy one of these:
 * - Discount applied — <CandidateOutcomeHero tone="success" title="50% off for 3 months" text="The discount applies from your next payment." factLabel="New price" factValue="199 ₽ a month" />.
 * - Paused — <CandidateOutcomeHero tone="paused" title="Paused for 2 months" text="No charges during the pause. Your history and favourites stay right here." factLabel="Resumes on" factValue="12 February" />.
 * - Cancelled — <CandidateOutcomeHero tone="neutral" title="Subscription cancelled" text="Come back anytime, your favourites will be waiting." factLabel="You can watch until" factValue="12 December" />.
 * @labels ivi, section, candidate
 */
const CandidateOutcomeHero = ({
    tone = 'success',
    icon = TONE_ICON[tone],
    title = TONE_COPY[tone].title,
    text = TONE_COPY[tone].text,
    factLabel = '',
    factValue = '',
    spacingTop = 12,
    spacingBottom = 12,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className = '',
    ariaLabelledBy,
}: CandidateOutcomeHeroProps) => {
    const titleId = useId();
    const [entered, setEntered] = useState(false);

    // Two frames let the browser paint the first state, so the plate can settle and
    // the live region exists before its content is replaced and announced.
    useEffect(() => {
        let secondFrame = 0;
        const firstFrame = requestAnimationFrame(() => {
            secondFrame = requestAnimationFrame(() => setEntered(true));
        });
        return () => {
            cancelAnimationFrame(firstFrame);
            cancelAnimationFrame(secondFrame);
        };
    }, []);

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
            <div className="flex w-full flex-col items-center gap-8 text-center font-sans">
                <div
                    aria-hidden="true"
                    className={`relative flex shrink-0 items-center justify-center rounded-full p-6 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out ${entered ? 'scale-100' : 'motion-safe:scale-95'}`}
                >
                    <span className={`absolute inset-0 rounded-full ${PLATE_TINT_CLASS[tone]}`} />
                    <span className="relative flex">
                        <SymbolIcon name={icon} size={56} color="currentColor" className={ICON_CLASS[tone]} />
                    </span>
                </div>
                <div role="status" aria-live="polite" aria-atomic="true" className="w-full">
                    <div key={entered ? 'announced' : 'initial'} className="flex w-full flex-col items-center gap-3 px-2">
                        <h2 id={titleId} className="m-0 max-w-full text-balance text-title font-bold text-text-base-primary">
                            {title}
                        </h2>
                        {text && (
                            <p className="m-0 max-w-full text-balance text-body font-regular text-text-base-secondary">{text}</p>
                        )}
                        {factValue && (
                            <div className="mt-5 flex max-w-full flex-col items-center gap-1 rounded-lg bg-surface-base-plate px-6 py-4">
                                {factLabel && (
                                    <span className="text-caption font-regular text-text-base-secondary">{factLabel}</span>
                                )}
                                <span className="text-subtitle font-bold text-text-base-primary">{factValue}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export const candidateOutcomeHeroMeta = {
    tone: { label: 'Outcome' },
    icon: { label: 'Icon' },
    title: { label: 'Headline' },
    text: { label: 'Message', hideable: true },
    factLabel: { label: 'Fact label', hideable: true },
    factValue: { label: 'Fact', hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateOutcomeHeroProps>;

export const candidateOutcomeHeroVariants = [
    {
        name: 'Success · discount',
        element: (
            <CandidateOutcomeHero
                tone="success"
                title={'50% off for 3\u00A0months'}
                text="The discount applies from your next payment. Everything else stays the same."
                factLabel="New price"
                factValue={'199\u00A0₽ a\u00A0month'}
            />
        ),
    },
    {
        name: 'Success · without fact',
        element: (
            <CandidateOutcomeHero
                tone="success"
                title="You are on the new plan"
                text="It starts right after the current period ends."
            />
        ),
    },
    {
        name: 'Paused · resume date',
        element: (
            <CandidateOutcomeHero
                tone="paused"
                title={'Paused for 2\u00A0months'}
                text="No charges during the pause. Your history and favourites stay right here."
                factLabel="Resumes on"
                factValue={'12\u00A0February'}
            />
        ),
    },
    {
        name: 'Neutral · cancelled',
        element: (
            <CandidateOutcomeHero
                tone="neutral"
                title="Subscription cancelled"
                text="Thank you for watching with us. Come back anytime, your favourites will be waiting."
                factLabel="You can watch until"
                factValue={'12\u00A0December'}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col">
        <span className="px-4 text-callout font-medium text-text-base-tertiary">{label}</span>
        {children}
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page py-6 font-sans">
        <PreviewGroup label="Success · discount">
            <CandidateOutcomeHero
                tone="success"
                title={'50% off for 3\u00A0months'}
                text="The discount applies from your next payment. Everything else stays the same."
                factLabel="New price"
                factValue={'199\u00A0₽ a\u00A0month'}
            />
        </PreviewGroup>
        <PreviewGroup label="Paused · resume date">
            <CandidateOutcomeHero
                tone="paused"
                title={'Paused for 2\u00A0months'}
                text="No charges during the pause. Your history and favourites stay right here."
                factLabel="Resumes on"
                factValue={'12\u00A0February'}
            />
        </PreviewGroup>
        <PreviewGroup label="Neutral · cancelled">
            <CandidateOutcomeHero
                tone="neutral"
                title="Subscription cancelled"
                text="Thank you for watching with us. Come back anytime, your favourites will be waiting."
                factLabel="You can watch until"
                factValue={'12\u00A0December'}
            />
        </PreviewGroup>
        <PreviewGroup label="Success · without fact">
            <CandidateOutcomeHero
                tone="success"
                title="You are on the new plan"
                text="It starts right after the current period ends."
            />
        </PreviewGroup>
    </div>
);

export { CandidateOutcomeHero };
export { Preview as CandidateOutcomeHeroPreview };
