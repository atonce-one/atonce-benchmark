import { RatingBlock } from './RatingBlock';
import { Section } from './Section';
import type { ComponentVariants, PropMeta } from './types';

type RatingSectionProps = {
    layout?: 'default' | 'detail';
    onRate?: () => void;
    rating?: number;
    spectacularity?: number;
    content?: 'spectacularity' | 'spectacularity + rate' | 'rate' | 'newRate';
};

/**
 * Section. The ratings block of a title card: «Рейтинг Иви» inside the page section; not the score chip alone.
 * RatingBlock sits inside it. Do not replace the section with one RatingPlate.
 * Copy one of these:
 * - Default — <RatingSection />.
 * - Detail layout — <RatingSection layout="detail" />.
 * - Rating count — <RatingSection content="rate" rating={9.1} />.
 * - Prompt to rate — <RatingSection content="newRate" />.
 * @labels ivi, section
 */
const RatingSection = ({
    layout = 'default',
    onRate,
    rating = 8.4,
    spectacularity = 8.4,
    content = 'spectacularity',
}: RatingSectionProps) => (
    <Section spacingTop={layout === 'detail' ? 0 : 6} spacingBottom={layout === 'detail' ? 8 : 6} gap="None">
        <RatingBlock onRate={onRate} content={content} type="samotis" style="marlin" rating={rating} spectacularity={spectacularity} />
    </Section>
);

export const ratingSectionMeta = {
    onRate: { hidden: true },
} satisfies PropMeta<RatingSectionProps>;

export const ratingSectionVariants = [
    { name: 'Default', element: <RatingSection /> },
    { name: 'Detail layout', element: <RatingSection layout="detail" /> },
    { name: 'Rating count', element: <RatingSection content="rate" rating={9.1} /> },
    { name: 'Prompt to rate', element: <RatingSection content="newRate" /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <RatingSection />
        <RatingSection layout="detail" />
    </div>
);

export { RatingSection };
export { Preview as RatingSectionPreview };
