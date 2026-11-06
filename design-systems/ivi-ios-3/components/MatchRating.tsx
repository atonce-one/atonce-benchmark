import { Section } from './Section';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, PropMeta, Range } from './types';

type MatchRatingProps = {
    percent: Range<0, 100>;
    size?: 'small' | 'medium';
    showIcon?: boolean;
    disabled?: boolean;
};

/**
 * Part, not a section. A small personal-match percentage with a flame; not the square rating chip and not a reaction face.
 * A short match line, such as a percentage that fits this viewer, in the title facts. Do not confuse it with RatingPlate or with a reaction face.
 * Copy one of these:
 * - Medium — <MatchRating percent={84} />.
 * - Small — <MatchRating percent={100} size="small" />.
 * - Without flame — <MatchRating percent={56} showIcon={false} />.
 * - Disabled — <MatchRating percent={84} disabled />.
 * @labels ivi, component
 */
const MatchRating = ({ percent, size = 'medium', showIcon = true, disabled = false }: MatchRatingProps) => {
    const value = Number.isFinite(percent) ? Math.max(0, Math.min(100, Math.round(percent))) : 0;
    return (
        <span
            className={`inline-flex flex-none whitespace-nowrap *:font-bold *:text-text-base-primary ${disabled ? 'opacity-40' : ''}`}
            aria-label={'Совпадение с вашими предпочтениями: ' + value + '%'}
        >
            <TextBadge
                appearance="text"
                variant="rolin"
                size={size === 'small' ? 'medium' : 'large'}
                icon={
                    showIcon ? (
                        <img
                            className="block size-4 object-contain"
                            src="/asset-manager/ivi/ios/files/images/matchrating.svg"
                            alt=""
                        />
                    ) : undefined
                }
            >
                {value}%
            </TextBadge>
        </span>
    );
};

export const matchRatingMeta = {
    percent: { label: 'Match, %' },
    showIcon: { hidden: true },
} satisfies PropMeta<MatchRatingProps>;

export const matchRatingVariants = [
    { name: 'Medium', element: <MatchRating percent={84} /> },
    { name: 'Small', element: <MatchRating percent={100} size="small" /> },
    { name: 'Without flame', element: <MatchRating percent={56} showIcon={false} /> },
    { name: 'Disabled', element: <MatchRating percent={84} disabled /> },
] satisfies ComponentVariants;

const Preview = () => (
    <Section background="Primary" spacingTop={4} gap="Wide">
        <MatchRating percent={84} />
        <MatchRating percent={100} size="small" />
        <MatchRating percent={56} showIcon={false} />
        <MatchRating percent={84} disabled />
    </Section>
);

export { MatchRating };
export { Preview as MatchRatingPreview };
