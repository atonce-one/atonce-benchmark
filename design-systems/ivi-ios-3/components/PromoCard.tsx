import { useEffect, useState } from 'react';
import { Button } from './Button';
import { runtimeVars } from './internal/runtime';
import { TextBadge } from './TextBadge';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Text } from './types';

type PromoCardVariant = 'content' | 'editorial' | 'live';
type PromoCardDensity = 'feed' | 'slider';

type PromoCardProps = {
    title?: Text;
    imageSrc?: ImagePath;
    logoSrc?: ImagePath;
    text?: Multiline;
    variant?: PromoCardVariant;
    badgeText?: Text;
    actionTitle?: Text;
    href?: Text;
    onClick?: () => void;
    enabled?: boolean;
    loading?: 'eager' | 'lazy';
    density?: PromoCardDensity;
    textColor?: Color;
    className?: Text;
};

const CARD_CLASS: Record<PromoCardDensity, string> = {
    feed: 'aspect-392/438 min-h-promo-card-min-h',
    slider: 'aspect-promo-card-slider min-h-0',
};

const SCRIM_CLASS: Record<PromoCardDensity, string> = {
    feed: 'top-promo-card-scrim bg-promo-card-scrim',
    slider: 'top-1/2 bg-promo-card-scrim-slider',
};

const BADGE_CLASS: Record<PromoCardDensity, string> = {
    feed: 'top-0',
    slider: 'top-3',
};

const CONTENT_CLASS: Record<PromoCardDensity, string> = {
    feed: 'gap-2 p-4',
    slider: 'gap-3 p-5',
};

const TITLE_CLASS: Record<PromoCardVariant, string> = {
    content: 'text-title-m max-compact:text-title-s',
    editorial: 'text-title-s',
    live: 'text-title-s',
};

const LOGO_CLASS: Record<PromoCardDensity, string> = {
    feed: 'h-promo-card-logo-h w-promo-card-logo',
    slider: 'h-auto max-h-promo-card-logo-max-h w-auto',
};

const TEXT_CLASS: Record<PromoCardDensity, string> = {
    feed: 'text-body',
    slider: 'line-clamp-2 text-caption',
};

const CTA_CLASS: Record<PromoCardDensity, string> = {
    feed: 'pt-2',
    slider: 'pt-1',
};

const OPEN =
    'absolute inset-0 size-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary';

const PREVIEW_IMAGE = '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg';

/**
 * Part, not a section. One promo card for a title, a collection or a live event, with artwork, synopsis and an optional button; not the carousel.
 * PromoSlider pages through these cards. Do not place the carousel when one card is enough, and do not use a feed card.
 * Copy one of these:
 * - Title · badge — <PromoCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" badgeText="Сериал Иви" text="Хирург попадает в больницу, где врачи борются со сверхъестественными силами." />.
 * - Editorial collection — <PromoCard variant="editorial" title="Больницы с секретами" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Медицинские драмы и триллеры" badgeText="Подборка редакции" />.
 * - Live event — <PromoCard variant="live" />.
 * - Slider · CTA — <PromoCard title="13 клиническая" imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg" text="Медицинский триллер" actionTitle="Смотреть" density="slider" />.
 * - Disabled · long title — <PromoCard enabled={false} />.
 * @labels ivi, component
 */
const PromoCard = ({
    title = '13 клиническая',
    imageSrc,
    logoSrc,
    text,
    variant = 'content',
    badgeText,
    actionTitle,
    href,
    onClick,
    enabled = true,
    loading = 'lazy',
    density = 'feed',
    textColor,
    className = '',
}: PromoCardProps) => {
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [imageSrc]);

    return (
        <article
            className={`relative isolate flex w-full items-end overflow-hidden rounded-lg bg-surface-base-weak-plate font-sans text-text-base-primary max-compact:min-h-promo-card-min-h-compact ${CARD_CLASS[density]} ${className}`}
        >
            {imageSrc && !failed && (
                <img
                    className="absolute inset-0 -z-2 size-full object-cover"
                    src={imageSrc}
                    alt=""
                    loading={loading}
                    decoding="async"
                    onError={() => setFailed(true)}
                />
            )}
            <div className={`pointer-events-none absolute inset-x-0 bottom-0 -z-1 ${SCRIM_CLASS[density]}`} />
            {badgeText && (
                <div className={`absolute inset-x-0 flex justify-center ${BADGE_CLASS[density]}`}>
                    <TextBadge
                        appearance={density === 'feed' ? 'promo' : 'solid'}
                        size="small"
                        rounding="square"
                        variant={variant === 'live' ? 'beirut' : 'madrid'}
                    >
                        {badgeText}
                    </TextBadge>
                </div>
            )}
            {enabled && href ? (
                <a className={OPEN} href={href} aria-label={title} />
            ) : enabled && onClick ? (
                <button className={`${OPEN} tap-highlight-transparent`} type="button" onClick={onClick} aria-label={title} />
            ) : null}
            <div className={`pointer-events-none flex w-full flex-col items-center text-center ${CONTENT_CLASS[density]}`}>
                {logoSrc ? (
                    <img
                        className={`max-w-full object-contain ${LOGO_CLASS[density]}`}
                        src={logoSrc}
                        alt={title}
                        loading={loading}
                        decoding="async"
                    />
                ) : (
                    <h2 className={`font-sans font-bold wrap-anywhere ${TITLE_CLASS[variant]}`}>{title}</h2>
                )}
                {text && (
                    <p
                        className={`w-full font-regular ${TEXT_CLASS[density]} ${textColor ? 'text-runtime-color' : 'text-text-base-primary'}`}
                        style={runtimeVars({ color: textColor })}
                    >
                        {text}
                    </p>
                )}
                {actionTitle && (
                    <div className={`pointer-events-auto relative w-full ${CTA_CLASS[density]}`}>
                        <Button style="primary" size={48} fullWidth href={href} onClick={onClick} disabled={!enabled} label={actionTitle} />
                    </div>
                )}
            </div>
        </article>
    );
};

export const promoCardMeta = {
    imageSrc: { hideable: true, label: 'Artwork' },
    logoSrc: { hideable: true, label: 'Logo' },
    text: { hideable: true },
    badgeText: { hideable: true, label: 'Badge' },
    actionTitle: { hideable: true, label: 'CTA' },
    href: { hideable: true },
    onClick: { hidden: true },
    loading: { hidden: true },
    textColor: { hideable: true },
    className: { hidden: true },
} satisfies PropMeta<PromoCardProps>;

export const promoCardVariants = [
    {
        name: 'Title · badge',
        element: (
            <PromoCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                badgeText="Сериал Иви"
                text="Хирург попадает в больницу, где врачи борются со сверхъестественными силами."
            />
        ),
    },
    {
        name: 'Editorial collection',
        element: (
            <PromoCard
                variant="editorial"
                title="Больницы с секретами"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Медицинские драмы и триллеры"
                badgeText="Подборка редакции"
            />
        ),
    },
    {
        name: 'Live event',
        element: <PromoCard variant="live" title="ЦСКА — Спартак" text="Мир РПЛ. Прямая трансляция" badgeText="Сегодня в 20:00 по МСК" />,
    },
    {
        name: 'Slider · CTA',
        element: (
            <PromoCard
                title="13 клиническая"
                imageSrc="/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg"
                text="Медицинский триллер"
                actionTitle="Смотреть"
                density="slider"
            />
        ),
    },
    {
        name: 'Disabled · long title',
        element: (
            <PromoCard
                title="История с очень длинным названием для всей семьи"
                text="Длинное описание проверяет переносы строк и высоту карточки."
                actionTitle="Смотреть"
                enabled={false}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="flex flex-col gap-6 bg-surface-base-page p-6">
        <PromoCard
            title="13 клиническая"
            imageSrc={PREVIEW_IMAGE}
            badgeText="Сериал Иви"
            text="Хирург попадает в больницу, где врачи борются со сверхъестественными силами."
        />
        <PromoCard
            variant="editorial"
            title="Больницы с секретами"
            imageSrc={PREVIEW_IMAGE}
            text="Медицинские драмы и триллеры"
            badgeText="Подборка редакции"
        />
        <PromoCard variant="live" title="ЦСКА — Спартак" text="Мир РПЛ. Прямая трансляция" badgeText="Сегодня в 20:00 по МСК" />
        <PromoCard title="13 клиническая" imageSrc={PREVIEW_IMAGE} text="Медицинский триллер" actionTitle="Смотреть" onClick={() => {}} density="slider" />
        <PromoCard
            title="История с очень длинным названием для всей семьи"
            text="Длинное описание проверяет переносы строк и высоту карточки."
            actionTitle="Смотреть"
            enabled={false}
        />
    </div>
);

export { PromoCard };
export { Preview as PromoCardPreview };
