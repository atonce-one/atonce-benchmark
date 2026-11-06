import type { ComponentVariants, PropMeta, Text } from './types';

type AgeRating = '0+' | '6+' | '12+' | '16+' | '18+';

type AgeBadgeProps = {
    age: AgeRating;
    className?: Text;
};

const AGE_ASSET: Record<AgeRating, string> = {
    '0+': '/asset-manager/ivi/ios/files/images/icons/0.svg',
    '6+': '/asset-manager/ivi/ios/files/images/icons/6.svg',
    '12+': '/asset-manager/ivi/ios/files/images/icons/12.svg',
    '16+': '/asset-manager/ivi/ios/files/images/icons/16.svg',
    '18+': '/asset-manager/ivi/ios/files/images/icons/18.svg',
};

const PREVIEW_AGES: AgeRating[] = ['0+', '6+', '12+', '16+', '18+'];

/**
 * Part, not a section. A fixed 28×16 pictogram of a Russian age rating (0+, 6+, 12+, 16+, 18+); not a text pill.
 * Place it on a poster or in title metadata, and pass age. Do not put it in a Cell leading slot beside a setting label: that row's rating is Cell meta text. Do not confuse it with TextBadge, and do not use it as a block.
 * Pass age (0+, 6+, 12+, 16+ or 18+). The frame does not change. Copy:
 * - For everyone · 0+ — <AgeBadge age="0+" />.
 * @labels ivi, component
 */
const AgeBadge = ({ age, className = '' }: AgeBadgeProps) => (
    <img
        src={AGE_ASSET[age]}
        alt={age}
        className={`block h-4 w-7 shrink-0 object-contain ${className}`}
    />
);

export const ageBadgeMeta = {
    className: { hidden: true },
} satisfies PropMeta<AgeBadgeProps>;

export const ageBadgeVariants = [
    { name: 'For everyone · 0+', element: <AgeBadge age="0+" /> },
    { name: 'Teen · 12+', element: <AgeBadge age="12+" /> },
    { name: 'Adults · 18+', element: <AgeBadge age="18+" /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page p-6">
        <div className="flex flex-col gap-3">
            <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">All ratings</span>
            <div className="flex flex-wrap items-center gap-3">
                {PREVIEW_AGES.map((age) => (
                    <AgeBadge key={age} age={age} />
                ))}
            </div>
        </div>
    </div>
);

export { AgeBadge };
export { Preview as AgeBadgePreview };
