import type { ReactNode } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TextBadge } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type OutcomeTone = 'success' | 'pause' | 'neutral';

type OutcomeMessage = {
    title: Text;
    highlight?: Text;
    text?: Multiline;
};

type CandidateOutcomeHeroProps = {
    tone?: OutcomeTone;
    title?: Text;
    highlight?: Text;
    text?: Multiline;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const TONE_ICON: Record<OutcomeTone, ReactNode> = {
    // TextBadge owns the success text colour. `*:contents` drops its pill box, so only the colour reaches the glyph.
    success: (
        <span className="flex *:contents">
            <TextBadge variant="successText">
                <span className="flex">
                    <SymbolIcon name="success" size={40} color="currentColor" />
                </span>
            </TextBadge>
        </span>
    ),
    pause: <SymbolIcon name="pause" size={40} color="currentColor" className="text-text-base-primary" />,
    neutral: <DefaultIcon name="clock" size={40} color="currentColor" className="text-icon-base-tertiary" />,
};

const DEFAULT_MESSAGE: Record<OutcomeTone, OutcomeMessage> = {
    success: {
        title: '50% off for 3\u00a0months is on',
        highlight: '199\u00a0₽ a month until 12\u00a0March',
        text: 'After that, 399\u00a0₽ a month',
    },
    pause: {
        title: 'Your subscription is paused',
        highlight: 'Back on 12\u00a0February',
        text: 'No charges until then',
    },
    neutral: {
        title: 'Your subscription is cancelled',
        highlight: 'Watch until 12\u00a0December',
        text: 'Come back anytime',
    },
};

/**
 * Section. A centred outcome message for a subscription action: a round status icon, a large title, an optional key date or price and one supporting line; not an empty state, not an offer with a button.
 * It has no buttons: the page pins its actions. Tone changes only the icon and its colour. Do not confuse it with EmptyState or with Widget.
 * Pass title together with highlight and text; without title the block shows the sample message of its tone. An empty title keeps a silent live region with no height.
 * Copy one of these:
 * - Discount applied — <CandidateOutcomeHero tone="success" title="50% off for 3 months is on" highlight="199 ₽ a month until 12 March" text="After that, 399 ₽ a month" />.
 * - Paused — <CandidateOutcomeHero tone="pause" title="Your subscription is paused" highlight="Back on 12 February" text="No charges until then" />.
 * - Before cancelling — <CandidateOutcomeHero tone="neutral" title="Cancel your subscription?" highlight="Access ends 12 December" text="You can watch everything until then" />.
 * - Cancelled — <CandidateOutcomeHero tone="neutral" title="Your subscription is cancelled" highlight="Watch until 12 December" text="Come back anytime" />.
 * @labels ivi, section, candidate
 */
const CandidateOutcomeHero = ({
    tone = 'success',
    title,
    highlight,
    text,
    spacingTop = 12,
    spacingBottom = 10,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateOutcomeHeroProps) => {
    // The sample copy is used as a whole, so a sample price never appears under a real title.
    const message: OutcomeMessage = title === undefined ? DEFAULT_MESSAGE[tone] : { title, highlight, text };
    const hasMessage = message.title !== '';

    return (
        <Section
            spacingTop={hasMessage ? spacingTop : 0}
            spacingBottom={hasMessage ? spacingBottom : 0}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy}
        >
            <div role="status" aria-live="polite" aria-atomic="true" className="w-full min-w-0 font-sans">
                {hasMessage && (
                    <div className="flex flex-col items-center gap-6 text-center">
                        <span
                            className="flex size-20 shrink-0 items-center justify-center rounded-full bg-surface-base-plate"
                            aria-hidden="true"
                        >
                            {TONE_ICON[tone]}
                        </span>
                        <div className="flex w-full min-w-0 flex-col items-center gap-3">
                            <div className="flex w-full min-w-0 items-center justify-center *:last:w-auto">
                                <BlockHeader
                                    header={message.title}
                                    size="title-bold-wrap"
                                    className="max-w-full min-w-0 flex-initial text-center wrap-anywhere"
                                />
                            </div>
                            {message.highlight && (
                                <p className="m-0 max-w-full text-body-l font-bold text-text-base-primary wrap-anywhere">
                                    {message.highlight}
                                </p>
                            )}
                            {message.text && (
                                <p className="m-0 max-w-full text-caption text-text-base-secondary wrap-anywhere">
                                    {message.text}
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </Section>
    );
};

export const candidateOutcomeHeroMeta = {
    highlight: { label: 'Key date or price', hideable: true },
    text: { label: 'Supporting line', hideable: true },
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
                title={'50% off for 3\u00a0months is on'}
                highlight={'199\u00a0₽ a month until 12\u00a0March'}
                text={'After that, 399\u00a0₽ a month'}
            />
        ),
    },
    {
        name: 'Plan changed',
        element: (
            <CandidateOutcomeHero
                tone="success"
                title="You’re moving to a cheaper plan"
                highlight={'249\u00a0₽ a month from 12\u00a0December'}
                text="Your current plan works until then"
            />
        ),
    },
    {
        name: 'Paused',
        element: (
            <CandidateOutcomeHero
                tone="pause"
                title="Your subscription is paused"
                highlight={'Back on 12\u00a0February'}
                text="No charges until then"
            />
        ),
    },
    {
        name: 'Before cancelling',
        element: (
            <CandidateOutcomeHero
                tone="neutral"
                title="Cancel your subscription?"
                highlight={'Access ends 12\u00a0December'}
                text="You can watch everything until then"
            />
        ),
    },
    {
        name: 'Cancelled',
        element: (
            <CandidateOutcomeHero
                tone="neutral"
                title="Your subscription is cancelled"
                highlight={'Watch until 12\u00a0December'}
                text="Come back anytime"
            />
        ),
    },
    {
        name: 'Without key line',
        element: (
            <CandidateOutcomeHero
                tone="neutral"
                title="Your subscription is cancelled"
                text="Come back anytime"
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewHeading = ({ children }: { children: Text }) => (
    <h3 className="m-0 text-body-l font-bold">{children}</h3>
);

const Preview = () => (
    <div className="grid gap-8 bg-surface-base-page p-6 font-sans text-text-base-secondary">
        <PreviewHeading>Success · discount applied</PreviewHeading>
        <CandidateOutcomeHero tone="success" />
        <PreviewHeading>Success · plan changed</PreviewHeading>
        <CandidateOutcomeHero
            tone="success"
            title="You’re moving to a cheaper plan"
            highlight={'249\u00a0₽ a month from 12\u00a0December'}
            text="Your current plan works until then"
        />
        <PreviewHeading>Pause</PreviewHeading>
        <CandidateOutcomeHero tone="pause" />
        <PreviewHeading>Neutral · before cancelling</PreviewHeading>
        <CandidateOutcomeHero
            tone="neutral"
            title="Cancel your subscription?"
            highlight={'Access ends 12\u00a0December'}
            text="You can watch everything until then"
        />
        <PreviewHeading>Neutral · cancelled</PreviewHeading>
        <CandidateOutcomeHero tone="neutral" />
        <PreviewHeading>Long title, no key line</PreviewHeading>
        <CandidateOutcomeHero
            tone="success"
            title={'Your new plan starts on 12\u00a0December, and your downloads stay with you'}
            text="Your current plan works until then"
        />
    </div>
);

export { CandidateOutcomeHero };
export { Preview as CandidateOutcomeHeroPreview };
