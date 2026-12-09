import { useEffect, useState } from 'react';
import { AgeBadge } from './AgeBadge';
import { ArrowIcon } from './ArrowIcon';
import { Button } from './Button';
import { ContentTypeIcon } from './ContentTypeIcon';
import { DefaultIcon } from './DefaultIcon';
import { OtherIcon } from './OtherIcon';
import { Section } from './Section';
import { TextBadge } from './TextBadge';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from './types';

type FeedPostMetric = {
    text: Text;
    kind: 'viewers' | 'rating' | 'feature' | 'editorial';
    icon?: 'blinking_eyes' | 'magnet' | 'balloon' | 'wreath_duo';
};

type FeedPostCardVariant = 'plain' | 'plate';

type FeedPostCardProps = {
    title?: Text;
    imageSrc?: ImagePath;
    text?: Multiline;
    variant?: FeedPostCardVariant;
    age?: '0+' | '6+' | '12+' | '16+' | '18+';
    selected?: boolean;
    onChange?: (selected: boolean) => void;
    onClick?: () => void;
    contextLabel?: Text;
    onContextClick?: () => void;
    metric?: FeedPostMetric;
    metadata?: Text[];
    enabled?: boolean;
    inProgress?: boolean;
    loading?: 'eager' | 'lazy';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const CARD_CLASS: Record<FeedPostCardVariant, string> = {
    plain: 'relative isolate w-full font-sans text-text-base-primary',
    plate: 'relative isolate w-full overflow-hidden rounded-lg bg-surface-base-plate font-sans text-text-base-primary',
};

const BODY_CLASS: Record<FeedPostCardVariant, string> = {
    plain: 'relative flex flex-col gap-2 px-3 pt-2',
    plate: 'relative flex flex-col gap-3 px-3 pt-2 pb-4',
};

const SYNOPSIS_TONE: Record<FeedPostCardVariant, string> = {
    plain: 'text-text-base-tertiary',
    plate: 'text-text-base-primary-strong',
};

// While a post is in progress the artwork and synopsis turn into placeholder plates.
const MEDIA_STATE = {
    ready: 'bg-surface-base-weak-plate text-inherit',
    pending: 'bg-surface-base-plate text-transparent *:invisible',
};

const MEDIA =
    'relative block aspect-392/220 w-full overflow-hidden rounded-lg border-0 p-0 tap-highlight-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary';

/**
 * Section. One full-width feed card: wide artwork, a synopsis, a favourite mark and a metric badge; not a promo card.
 * It can sit on the page background or on a plate. Do not use PromoCard or a wide poster row instead.
 * Copy one of these:
 * - Plain · viewers — <FeedPostCard imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." age="18+" metadata={['фантастика', '1 сезон']} metric={{kind: 'viewers', text: '35 тыс сейчас смотрят'}} /> (kind viewers).
 * - In favourites · rating — <FeedPostCard imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." selected metric={{kind: 'rating', text: '8,5'}} />.
 * - Plate · from favourites — <FeedPostCard imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" title="13 клиническая" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." variant="plate" contextLabel="Из избранного" age="18+" />.
 * - No artwork · feature — <FeedPostCard /> (kind feature).
 * - Loading — <FeedPostCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." inProgress />.
 * - Disabled · editorial — <FeedPostCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами." enabled={false} metric={{kind: 'editorial', text: 'Выбор Иви'}} /> (kind editorial).
 * @labels ivi, section
 */
const FeedPostCard = ({
    title = '13 клиническая',
    imageSrc,
    text,
    variant = 'plain',
    age,
    selected,
    onChange,
    onClick,
    contextLabel,
    onContextClick,
    metric,
    metadata = [],
    enabled = true,
    inProgress = false,
    loading = 'lazy',
    spacingTop = 0,
    spacingBottom = 10,
    sidePadding = 'None',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: FeedPostCardProps) => {
    const [localSelected, setLocalSelected] = useState(false);
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [imageSrc]);
    const isSelected = selected ?? localSelected;
    const change = () => {
        const next = !isSelected;
        if (selected === undefined) setLocalSelected(next);
        onChange?.(next);
    };
    const mediaClass = `${MEDIA} ${MEDIA_STATE[inProgress ? 'pending' : 'ready']}`;
    const synopsisClass = `line-clamp-3 min-w-0 flex-1 pt-1 text-body font-regular ${inProgress ? 'bg-surface-base-plate text-transparent' : SYNOPSIS_TONE[variant]}`;
    const artwork = (
        <>
            {imageSrc && !failed ? (
                <img className="size-full object-cover" src={imageSrc} loading={loading} decoding="async" alt={title} onError={() => setFailed(true)} />
            ) : (
                <span className="absolute inset-6 grid place-content-center text-center text-title-m font-bold">{title}</span>
            )}
            {age && (
                <span className="absolute right-2 bottom-2">
                    <AgeBadge age={age} />
                </span>
            )}
        </>
    );
    return (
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
            <article className={CARD_CLASS[variant]} aria-busy={inProgress}>
                {variant === 'plate' && imageSrc && !failed && (
                    <img
                        className="absolute inset-0 -z-1 size-full object-cover opacity-24 blur-feed-post-ambient"
                        src={imageSrc}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                    />
                )}
                {onClick ? (
                    <button type="button" className={`${mediaClass} cursor-pointer`} onClick={onClick} disabled={!enabled || inProgress} aria-label={title}>
                        {artwork}
                    </button>
                ) : (
                    <div className={mediaClass}>{artwork}</div>
                )}
                <div className={BODY_CLASS[variant]}>
                    {contextLabel && (
                        <div>
                            <Button
                                style="secondaryOverlay"
                                size={32}
                                leftSide={<DefaultIcon name="favorite_remove" size={16} />}
                                rightSide={<ArrowIcon name="right" size={12} />}
                                onClick={onContextClick}
                                disabled={!enabled || inProgress}
                                label={contextLabel}
                            />
                        </div>
                    )}
                    <div className="flex items-start gap-2">
                        {text && <p className={synopsisClass}>{text}</p>}
                        {variant === 'plain' && (
                            <div className="grid size-9 flex-none place-items-center">
                                <Button
                                    style="tertiary"
                                    size={32}
                                    iconMode="onlyIcon"
                                    paddingX="empty"
                                    ariaLabel={isSelected ? 'Убрать из избранного' : 'В избранное'}
                                    ariaPressed={isSelected}
                                    onClick={change}
                                    disabled={!enabled || inProgress}
                                    icon={<DefaultIcon name={isSelected ? 'favorite_remove' : 'favorite'} size={20} />}
                                />
                            </div>
                        )}
                    </div>
                    {(metric || metadata.length > 0) && (
                        <div className={`flex flex-wrap items-center gap-x-2 gap-y-1.5 text-caption font-medium ${inProgress ? 'invisible' : ''}`}>
                            {metric && (
                                <TextBadge
                                    appearance="text"
                                    size="medium"
                                    variant={metric.kind === 'viewers' ? 'alexandria' : metric.kind === 'rating' ? 'beirut' : metric.kind === 'editorial' ? 'madrid' : 'york'}
                                    decoration={metric.kind === 'rating' && !metric.icon ? 'laurel' : 'none'}
                                    icon={
                                        metric.icon ? (
                                            <ContentTypeIcon name={metric.icon} size={12} color="currentColor" />
                                        ) : metric.kind === 'viewers' ? (
                                            <ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" />
                                        ) : metric.kind === 'editorial' ? (
                                            <OtherIcon name="reposition_ivi" size={12} color="currentColor" />
                                        ) : undefined
                                    }
                                >
                                    {metric.text}
                                </TextBadge>
                            )}
                            {metadata.map((item, index) => (
                                <span key={index}>{item}</span>
                            ))}
                        </div>
                    )}
                </div>
            </article>
        </Section>
    );
};

export const feedPostCardMeta = {
    onChange: { hidden: true },
    onClick: { hidden: true },
    onContextClick: { hidden: true },
    loading: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
    selected: { label: 'In favourites' },
    imageSrc: { hideable: true, label: 'Artwork' },
    text: { hideable: true, label: 'Synopsis' },
    age: { hideable: true },
    contextLabel: { hideable: true },
    metric: { hideable: true },
    metadata: { label: 'Metadata' },
    backgroundColor: { hideable: true },
} satisfies PropMeta<FeedPostCardProps>;

export const feedPostCardVariants = [
    {
        name: 'Plain · viewers',
        element: (
            <FeedPostCard
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                age="18+"
                metadata={['фантастика', '1 сезон']}
                metric={{ kind: 'viewers', text: '35 тыс сейчас смотрят' }}
            />
        ),
    },
    {
        name: 'In favourites · rating',
        element: (
            <FeedPostCard
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                selected
                metric={{ kind: 'rating', text: '8,5' }}
            />
        ),
    },
    {
        name: 'Plate · from favourites',
        element: (
            <FeedPostCard
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                title="13 клиническая"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                variant="plate"
                contextLabel="Из избранного"
                age="18+"
            />
        ),
    },
    {
        name: 'No artwork · feature',
        element: (
            <FeedPostCard
                title="История с очень длинным названием"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                metric={{ kind: 'feature', text: 'Сразу интересно', icon: 'magnet' }}
            />
        ),
    },
    {
        name: 'Loading',
        element: (
            <FeedPostCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                inProgress
            />
        ),
    },
    {
        name: 'Disabled · editorial',
        element: (
            <FeedPostCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами."
                enabled={false}
                metric={{ kind: 'editorial', text: 'Выбор Иви' }}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_IMAGE = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg';
const PREVIEW_TEXT = 'Хирург с неизлечимой болезнью попадает в больницу, где врачи борются со сверхъестественными силами.';

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page p-6">
        <FeedPostCard
            imageSrc={PREVIEW_IMAGE}
            title="13 клиническая"
            text={PREVIEW_TEXT}
            age="18+"
            metadata={['фантастика', '1 сезон']}
            metric={{ kind: 'viewers', text: '35 тыс сейчас смотрят' }}
        />
        <FeedPostCard imageSrc={PREVIEW_IMAGE} title="13 клиническая" text={PREVIEW_TEXT} selected metric={{ kind: 'rating', text: '8,5' }} />
        <FeedPostCard imageSrc={PREVIEW_IMAGE} title="13 клиническая" text={PREVIEW_TEXT} variant="plate" contextLabel="Из избранного" age="18+" />
        <FeedPostCard title="История с очень длинным названием" text={PREVIEW_TEXT + PREVIEW_TEXT} metric={{ kind: 'feature', text: 'Сразу интересно', icon: 'magnet' }} />
        <FeedPostCard title="13 клиническая" imageSrc={PREVIEW_IMAGE} text={PREVIEW_TEXT} inProgress />
        <FeedPostCard title="13 клиническая" imageSrc={PREVIEW_IMAGE} text={PREVIEW_TEXT} enabled={false} metric={{ kind: 'editorial', text: 'Выбор Иви' }} />
    </div>
);

export { FeedPostCard };
export { Preview as FeedPostCardPreview };
