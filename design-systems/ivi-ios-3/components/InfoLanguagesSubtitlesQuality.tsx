import { Section } from './Section';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, PropMeta, Text } from './types';

type InfoLayout = 'default' | 'detail';

type InfoLanguagesSubtitlesQualityProps = {
    layout?: InfoLayout;
    languages?: Text;
    subtitles?: Text;
    qualities?: Text[];
};

const ROW_CLASS: Record<InfoLayout, string> = {
    default: 'flex items-center justify-between border-b border-border-overlay-medium pb-3 last:border-b-0 last:pb-0',
    detail: 'flex items-center justify-between gap-4 border-b border-border-overlay-medium pb-3 last:border-b-0 last:pb-0',
};

const KEY_CLASS: Record<InfoLayout, string> = {
    default: 'text-body text-text-base-tertiary',
    detail: 'text-caption text-text-base-tertiary',
};

const BADGES_CLASS: Record<InfoLayout, string> = {
    default: 'flex items-center gap-2',
    detail: 'flex flex-wrap items-center justify-end gap-1',
};

/**
 * Section. A title-page table of languages, subtitles and quality badges; not one badge and not a settings row.
 * A label on the left and values on the right. Do not replace it with one badge or with Cell.
 * Copy one of these:
 * - Default — <InfoLanguagesSubtitlesQuality />.
 * - Detail page — <InfoLanguagesSubtitlesQuality layout="detail" />.
 * - Many qualities — <InfoLanguagesSubtitlesQuality layout="detail" languages="русский, английский, оригинальный" subtitles="русские" qualities={['4K', 'HDR', 'Full HD', 'HD', '5.1', 'Dolby Atmos']} />.
 * @labels ivi, section
 */
const InfoLanguagesSubtitlesQuality = ({
    layout = 'default',
    languages = 'русский, английский',
    subtitles = 'русские, английские',
    qualities = ['4K', 'Full HD', '5.1'],
}: InfoLanguagesSubtitlesQualityProps) => (
    <Section spacingTop={layout === 'detail' ? 0 : 6} spacingBottom={layout === 'detail' ? 8 : 6} gap="None">
        <div className="flex flex-col gap-3 font-sans font-regular">
            <div className={ROW_CLASS[layout]}>
                <span className={KEY_CLASS[layout]}>Languages</span>
                <span className="text-right text-body text-text-base-primary">{languages}</span>
            </div>
            <div className={ROW_CLASS[layout]}>
                <span className={KEY_CLASS[layout]}>Subtitles</span>
                <span className="text-right text-body text-text-base-primary">{subtitles}</span>
            </div>
            <div className={ROW_CLASS[layout]}>
                <span className={KEY_CLASS[layout]}>Quality</span>
                <div className={BADGES_CLASS[layout]}>
                    {qualities.map((quality, index) => (
                        <TextBadge key={index} variant="rolin" size={layout === 'detail' ? 'medium' : 'small'} rounding="square" paddingX="narrow">
                            {quality}
                        </TextBadge>
                    ))}
                </div>
            </div>
        </div>
    </Section>
);

export const infoLanguagesSubtitlesQualityMeta = {
    languages: { hideable: true },
    subtitles: { hideable: true },
    qualities: { hideable: true, label: 'Quality' },
} satisfies PropMeta<InfoLanguagesSubtitlesQualityProps>;

export const infoLanguagesSubtitlesQualityVariants = [
    { name: 'Default', element: <InfoLanguagesSubtitlesQuality /> },
    { name: 'Detail page', element: <InfoLanguagesSubtitlesQuality layout="detail" /> },
    {
        name: 'Many qualities',
        element: (
            <InfoLanguagesSubtitlesQuality
                layout="detail"
                languages="русский, английский, оригинальный"
                subtitles="русские"
                qualities={['4K', 'HDR', 'Full HD', 'HD', '5.1', 'Dolby Atmos']}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <InfoLanguagesSubtitlesQuality layout="default" />
        <InfoLanguagesSubtitlesQuality layout="detail" />
    </div>
);

export { InfoLanguagesSubtitlesQuality };
export { Preview as InfoLanguagesSubtitlesQualityPreview };
