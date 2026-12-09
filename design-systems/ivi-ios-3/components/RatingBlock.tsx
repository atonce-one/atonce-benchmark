import type { ReactNode } from 'react';
import { Button } from './Button';
import { RatingPlate } from './RatingPlate';
import type { ComponentVariants, PropMeta, Text } from './types';

type RatingBlockContent = 'spectacularity' | 'spectacularity + rate' | 'rate' | 'newRate';
type RatingBlockTypeCodename = 'samotis' | 'pirpuis' | 'torraum' | 'drossyis';
type RatingBlockStyleCodename = 'marlin' | 'adrian' | 'kai' | 'tad';

type RatingBlockProps = {
    content?: RatingBlockContent;
    type?: RatingBlockType;
    style?: RatingBlockStyle;
    rating?: number;
    spectacularity?: number;
    rateCount?: number;
    onRate?: () => void;
    className?: Text;
};

const TYPE_CLASS: Record<RatingBlockTypeCodename, string> = {
    samotis: 'min-h-12 px-2.5 py-2',
    pirpuis: 'min-h-12 px-3 py-2',
    torraum: 'min-h-20 py-2.5 pr-5 pl-2.5',
    drossyis: 'min-h-16 px-3 py-2.5',
};

const CONTENT_CLASS: Record<RatingBlockTypeCodename, string> = {
    samotis: 'gap-3',
    pirpuis: 'w-full flex-row justify-between gap-3',
    torraum: 'w-full gap-4',
    drossyis: 'w-full justify-between gap-3',
};

const SUBTITLE_COLOR_CLASS: Record<RatingBlockTypeCodename, string> = {
    samotis: 'text-text-base-tertiary',
    pirpuis: 'text-text-base-tertiary',
    torraum: 'text-text-base-secondary',
    drossyis: 'text-text-base-tertiary',
};

const TITLE_CLASS = 'text-body font-medium text-text-base-primary';
const CONTENT_BASE_CLASS = 'relative z-1 flex flex-1 items-center';

// The muted styles repaint the plate grey whatever its score; the plate is the first child of its row.
const MUTED_PLATE_CLASS = '*:first:bg-badge-dublin';

const RATING_BLOCK_TYPE_CODENAME = {
    inline: 'samotis',
    prompt: 'pirpuis',
    large: 'torraum',
    count: 'drossyis',
} as const satisfies Record<string, RatingBlockTypeCodename>;

type RatingBlockTypeName = keyof typeof RATING_BLOCK_TYPE_CODENAME;
type RatingBlockType = RatingBlockTypeName | RatingBlockTypeCodename;

const toRatingBlockTypeCodename = (value: RatingBlockType): RatingBlockTypeCodename =>
    value in RATING_BLOCK_TYPE_CODENAME ? RATING_BLOCK_TYPE_CODENAME[value as RatingBlockTypeName] : (value as RatingBlockTypeCodename);

const RATING_BLOCK_STYLE_CODENAME = {
    branded: 'marlin',
    muted: 'adrian',
} as const satisfies Record<string, RatingBlockStyleCodename>;

type RatingBlockStyleName = keyof typeof RATING_BLOCK_STYLE_CODENAME;
type RatingBlockStyle = RatingBlockStyleName | RatingBlockStyleCodename;

const toRatingBlockStyleCodename = (value: RatingBlockStyle): RatingBlockStyleCodename =>
    value in RATING_BLOCK_STYLE_CODENAME ? RATING_BLOCK_STYLE_CODENAME[value as RatingBlockStyleName] : (value as RatingBlockStyleCodename);

/**
 * Part, not a section. The compact «Рейтинг Иви» pair: a score plate, a caption and a rate button; not the whole ratings section.
 * RatingSection places this pair inside itself. Do not use the pair as a section, and do not confuse it with a score square that has no button.
 * Types: inline, prompt, large, count. Older codenames still work: samotis = inline, pirpuis = prompt, torraum = large, drossyis = count.
 * Styles: branded, muted. Older codenames still work: marlin and kai = branded, adrian and tad = muted.
 * Copy one of these:
 * - Plate inline — <RatingBlock type="inline" content="spectacularity" rating={9.3} />.
 * - Prompt to rate — <RatingBlock type="prompt" content="newRate" />.
 * - Large plate — <RatingBlock type="large" rating={8.7} spectacularity={8.9} rateCount={120000} />.
 * - Rating count — <RatingBlock type="count" content="rate" rateCount={54231} />.
 * - Muted plate — <RatingBlock type="inline" content="spectacularity" style="muted" rating={6.4} />.
 * @labels ivi, component
 */
const RatingBlock = ({
    content = 'spectacularity',
    type: typeProp = 'inline',
    style: styleProp = 'branded',
    rating = 9.3,
    spectacularity = 9.3,
    rateCount = 252558,
    onRate,
    className = '',
}: RatingBlockProps) => {
    const style = toRatingBlockStyleCodename(styleProp);
    const type = toRatingBlockTypeCodename(typeProp);
    const formatRating = (value: number) => value.toFixed(1).replace('.', ',');
    const formatCount = (count: number) => count.toLocaleString('ru-RU').replace(/,/g, ' ');

    const getSubtitleText = () => {
        switch (content) {
            case 'spectacularity':
            case 'spectacularity + rate':
                return `Зрелищность ${formatRating(spectacularity)}`;
            case 'rate':
                return `${formatCount(rateCount)} оценок`;
            case 'newRate':
                return 'Поставьте свою оценку';
        }
    };

    const showPlate = type === 'samotis' || type === 'torraum';
    const showBackground = type === 'torraum' || type === 'drossyis';
    const plateSize = type === 'torraum' ? 'ash' : 'wyrms';
    const plateOnRight = false;
    const isHighRating = style === 'marlin' || style === 'tad';
    const plateRowClass = showPlate && !isHighRating ? MUTED_PLATE_CLASS : '';
    const subtitleClass = `text-caption font-regular ${SUBTITLE_COLOR_CLASS[type]}`;

    const containerClasses = [
        'relative flex items-center rounded-lg bg-surface-base-plate font-sans',
        TYPE_CLASS[type],
        showBackground ? 'overflow-hidden' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');
    const contentClasses = `${CONTENT_BASE_CLASS} ${CONTENT_CLASS[type]}`;

    const renderPlate = () => {
        if (!showPlate) return null;
        return <RatingPlate size={plateSize} source={isHighRating ? 'ivi' : undefined} rating={rating} />;
    };

    const renderText = () => {
        const showRateCount = content === 'spectacularity + rate' && type === 'torraum';
        return (
            <div className="flex min-w-0 flex-1 flex-col">
                {content === 'spectacularity + rate' && type === 'torraum' && (
                    <div className="flex flex-col">
                        <span className={TITLE_CLASS}>Рейтинг Иви</span>
                        <span className="text-body font-medium text-text-base-secondary">{getSubtitleText()}</span>
                    </div>
                )}
                {!(content === 'spectacularity + rate' && type === 'torraum') && (
                    <>
                        <span className={TITLE_CLASS}>Рейтинг Иви</span>
                        <span className={subtitleClass}>{getSubtitleText()}</span>
                    </>
                )}
                {showRateCount && <span className="text-caption font-regular text-text-base-secondary">{formatCount(rateCount)} оценок</span>}
            </div>
        );
    };

    const renderButton = () => <Button style="secondaryOverlay" size={32} onClick={onRate} label="Оценить" />;

    if (type === 'pirpuis') {
        return (
            <div className={containerClasses}>
                <div className={contentClasses}>
                    <div className="flex min-h-12 flex-col justify-center">
                        <span className={TITLE_CLASS}>Рейтинг Иви</span>
                        <span className={subtitleClass}>{getSubtitleText()}</span>
                    </div>
                    {renderButton()}
                </div>
            </div>
        );
    }

    if (type === 'drossyis') {
        return (
            <div className={containerClasses}>
                {showBackground && <div className="absolute inset-0 rounded-lg bg-surface-base-plate" />}
                <div className={contentClasses}>
                    <div className="flex min-w-0 flex-1 flex-col">
                        <span className={TITLE_CLASS}>Рейтинг Иви</span>
                        <span className={subtitleClass}>{getSubtitleText()}</span>
                    </div>
                    {renderButton()}
                </div>
            </div>
        );
    }

    if (type === 'torraum') {
        return (
            <div className={containerClasses}>
                {showBackground && <div className="absolute inset-0 rounded-lg bg-surface-base-plate" />}
                <div className={contentClasses}>
                    <div className={`flex flex-1 items-center gap-4 ${plateRowClass}`}>
                        {!plateOnRight && renderPlate()}
                        {renderText()}
                        {plateOnRight && renderPlate()}
                    </div>
                    {renderButton()}
                </div>
            </div>
        );
    }

    return (
        <div className={containerClasses}>
            <div className={`${contentClasses} ${plateRowClass}`}>
                {renderPlate()}
                {renderText()}
                {renderButton()}
            </div>
        </div>
    );
};

export const ratingBlockMeta = {
    onRate: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<RatingBlockProps>;

export const ratingBlockVariants = [
    { name: 'Plate inline · samotis', element: <RatingBlock type="samotis" content="spectacularity" rating={9.3} /> },
    { name: 'Prompt to rate · pirpuis', element: <RatingBlock type="pirpuis" content="newRate" /> },
    {
        name: 'Large plate · torraum',
        element: <RatingBlock type="torraum" content="spectacularity + rate" rating={8.7} spectacularity={8.9} rateCount={120000} />,
    },
    { name: 'Rating count · drossyis', element: <RatingBlock type="drossyis" content="rate" rateCount={54231} /> },
    { name: 'Muted plate · adrian', element: <RatingBlock type="samotis" content="spectacularity" style="adrian" rating={6.4} /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-normal font-medium text-text-base-tertiary">{title}</span>
        {children}
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <PreviewGroup title="samotis">
            <RatingBlock type="samotis" content="spectacularity" rating={9.3} />
        </PreviewGroup>
        <PreviewGroup title="pirpuis">
            <RatingBlock type="pirpuis" content="newRate" />
        </PreviewGroup>
        <PreviewGroup title="torraum">
            <RatingBlock type="torraum" content="spectacularity + rate" rating={8.7} spectacularity={8.9} rateCount={120000} />
        </PreviewGroup>
        <PreviewGroup title="drossyis">
            <RatingBlock type="drossyis" content="rate" rateCount={54231} />
        </PreviewGroup>
        <PreviewGroup title="style: marlin (branded)">
            <RatingBlock type="samotis" content="spectacularity" style="marlin" rating={9.1} />
        </PreviewGroup>
        <PreviewGroup title="style: adrian (muted)">
            <RatingBlock type="samotis" content="spectacularity" style="adrian" rating={6.4} />
        </PreviewGroup>
    </div>
);

export { RatingBlock };
export { Preview as RatingBlockPreview };
