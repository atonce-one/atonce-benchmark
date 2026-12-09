import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from './Button';
import { PosterApp } from './PosterApp';
import { SubscriptionBadge } from './SubscriptionBadge';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Text } from './types';

type BadgeBrand =
    | 'ivi'
    | 'amediateka'
    | 'paramount'
    | 'start'
    | 'currency_ruble'
    | 'tv'
    | 'pull'
    | 'reposition_ivi'
    | 'kinopoisk'
    | 'yandexPlus';

type PromoPoster = {
    imageSrc: ImagePath;
    alt?: Text;
};

type SubscriptionPromoCardProps = {
    loading?: 'eager' | 'lazy';
    title?: Text;
    subtitle?: Multiline;
    mediaType?: 'posters' | 'image' | 'none';
    posters?: PromoPoster[];
    imageSrc?: ImagePath;
    imageAlt?: Text;
    brand?: BadgeBrand;
    extraBrand?: BadgeBrand;
    subscriptionLogo?: ReactNode;
    extraSubscriptionLogo?: ReactNode;
    hasButton?: boolean;
    buttonText?: Text;
    buttonSize?: 24 | 32;
    state?: 'idle' | 'pressed' | 'disabled';
    onClick?: () => void;
    onButtonClick?: () => void;
    className?: Text;
};

const POSTER_WIDTHS = [124, 97, 76];

// The posters overlap right-to-left: the first one sits on top.
const POSTER_CLASS = ['z-3 -mr-8', 'z-2 -mr-8', 'z-1'];

/**
 * Part, not a section. One subscription promotion of a fixed card width: overlapping posters or a single image, logos, copy and a button. Never a full-width page section.
 * It lives inside MoreSubscriptions, in the carousel or the list. A lone card leaves an empty band on the right. Do not place it as a page child, and do not confuse it with SubscriptionHero.
 * Copy one of these:
 * - The shelf, not this card alone — <MoreSubscriptions layout="carousel" header="Больше сериалов и фильмов" subheader="Подключите подписку партнёра" promoCards={[ {title: 'Смотри только на Иви', subtitle: 'Оригинальные драмы, комедии, детский и семейный контент', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память'}, ],}, {title: 'Амедиатека', brand: 'amediateka', subtitle: 'Сериалы HBO и премьеры мировых студий', buttonText: 'Подключить', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', alt: 'Алиса в стране чудес'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/clouds_2020.jpg', alt: 'Облака'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg', alt: 'Белорусский вокзал'}, ],}, ]} />.
 * - Posters — <SubscriptionPromoCard posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет" />.
 * - Image — <SubscriptionPromoCard mediaType="image" imageSrc="/asset-manager/ivi/ios/files/images/football-guys.png" imageAlt="Футболисты" subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет" />.
 * - Text only — <SubscriptionPromoCard mediaType="none" />.
 * - Two logos — <SubscriptionPromoCard posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} extraBrand="start" buttonText="Подключить" />.
 * - Compact price · 24 — <SubscriptionPromoCard title="Яндекс Плюс" brand="yandexPlus" posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} buttonSize={24} buttonText="449 ₽ в месяц" />.
 * - Disabled — <SubscriptionPromoCard posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски'}, ]} state="disabled" />.
 * @labels ivi, component
 */
const SubscriptionPromoCard = ({
    loading = 'lazy',
    title = 'Смотри только на Иви',
    subtitle,
    mediaType = 'posters',
    posters = [],
    imageSrc,
    imageAlt = '',
    brand = 'reposition_ivi',
    extraBrand,
    subscriptionLogo,
    extraSubscriptionLogo,
    hasButton = true,
    buttonSize = 32,
    buttonText = 'Подробнее',
    state = 'idle',
    onClick,
    onButtonClick,
    className = '',
}: SubscriptionPromoCardProps) => {
    const disabled = state === 'disabled';
    return (
        <article
            className={[
                'relative flex w-subscription-promo-card max-w-full shrink-0 flex-col items-start gap-4 font-sans text-text-base-primary transition-transform duration-150 subscription-promo-card-press motion-reduce:transition-none',
                disabled && 'opacity-48',
                state === 'pressed' && 'origin-center scale-92',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            aria-disabled={disabled || undefined}
        >
            {onClick && (
                <button
                    type="button"
                    className="absolute inset-0 z-1 size-full cursor-pointer rounded-md border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-base-primary disabled:cursor-default"
                    onClick={onClick}
                    disabled={disabled}
                    aria-label={title}
                />
            )}
            {mediaType === 'posters' && posters.length > 0 && (
                <div className="isolate flex w-subscription-promo-card-media max-w-full items-center *:min-w-0">
                    {posters.slice(0, 3).map((poster, i) => (
                        <PosterApp
                            loading={loading}
                            key={poster.imageSrc + i}
                            imageSrc={poster.imageSrc}
                            alt={poster.alt || ''}
                            width={POSTER_WIDTHS[i]}
                            className={POSTER_CLASS[i]}
                        />
                    ))}
                </div>
            )}
            {mediaType === 'image' && imageSrc && (
                <img
                    loading={loading}
                    decoding="async"
                    className="block h-subscription-promo-card-image-h w-subscription-promo-card-media max-w-full object-contain"
                    src={imageSrc}
                    alt={imageAlt}
                />
            )}
            <div className="flex w-full flex-col gap-3">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <div
                            className={[
                                'flex shrink-0 items-center gap-0.5 empty:hidden',
                                subscriptionLogo === undefined ? '*:first:size-5' : '',
                                extraSubscriptionLogo === undefined && extraBrand ? '*:last:size-5' : '',
                            ].join(' ')}
                        >
                            {subscriptionLogo !== undefined ? subscriptionLogo : <SubscriptionBadge brand={brand} size="zellu" />}
                            {extraSubscriptionLogo !== undefined
                                ? extraSubscriptionLogo
                                : extraBrand && <SubscriptionBadge brand={extraBrand} size="zellu" />}
                        </div>
                        <div className="min-w-0 flex-1 truncate text-body-relaxed font-bold">{title}</div>
                    </div>
                    {subtitle && <div className="text-body font-regular wrap-anywhere text-text-base-secondary">{subtitle}</div>}
                </div>
                {hasButton && (
                    <div className="relative z-2 flex self-start *:disabled:opacity-100">
                        <Button
                            size={buttonSize}
                            style="lightBlur"
                            paddingX="narrow"
                            disabled={disabled}
                            onClick={onButtonClick ?? onClick}
                            label={buttonText}
                        />
                    </div>
                )}
            </div>
        </article>
    );
};

export const subscriptionPromoCardMeta = {
    onClick: { hidden: true },
    onButtonClick: { hidden: true },
    className: { hidden: true },
    subscriptionLogo: { hidden: true },
    extraSubscriptionLogo: { hidden: true },
    hasButton: { hidden: true },
    loading: { hidden: true },
    subtitle: { hideable: true, label: 'Description' },
    extraBrand: { hideable: true, label: 'Second brand' },
    imageSrc: { hideable: true, label: 'Image' },
    imageAlt: { hidden: true },
    posters: { hideable: true, label: 'Posters' },
    mediaType: { label: 'Media' },
    buttonText: { label: 'Button' },
} satisfies PropMeta<SubscriptionPromoCardProps>;

export const subscriptionPromoCardVariants = [
    {
        name: 'Posters',
        element: (
            <SubscriptionPromoCard
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет"
            />
        ),
    },
    {
        name: 'Image',
        element: (
            <SubscriptionPromoCard
                mediaType="image"
                imageSrc="/asset-manager/ivi/ios/files/images/football-guys.png"
                imageAlt="Футболисты"
                subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет"
            />
        ),
    },
    {
        name: 'Text only',
        element: (
            <SubscriptionPromoCard
                mediaType="none"
                subtitle="Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет"
            />
        ),
    },
    {
        name: 'Two logos',
        element: (
            <SubscriptionPromoCard
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                extraBrand="start"
                buttonText="Подключить"
            />
        ),
    },
    {
        name: 'Compact price · 24',
        element: (
            <SubscriptionPromoCard
                title="Яндекс Плюс"
                brand="yandexPlus"
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                buttonSize={24}
                buttonText="449 ₽ в месяц"
            />
        ),
    },
    {
        name: 'Disabled',
        element: (
            <SubscriptionPromoCard
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
                ]}
                state="disabled"
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_POSTERS: PromoPoster[] = [
    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg', alt: 'Ронин' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/po-bratski.jpg', alt: 'По-братски' },
];
const PREVIEW_IMAGE = '/asset-manager/ivi/ios/files/images/football-guys.png';
const PREVIEW_SUBTITLE = 'Оригинальные драмы, комедии, детский и семейный контент российского производства последних лет';
const PREVIEW_STATES = ['idle', 'pressed', 'disabled'] as const;
const PREVIEW_MEDIA = ['posters', 'image', 'none'] as const;
const PREVIEW_GRID = 'grid items-start gap-8 tablet:grid-cols-3';

const PreviewHeading = ({ children }: { children: ReactNode }) => (
    <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{children}</h3>
);

const PreviewSample = ({ label, previewCase, children }: { label: Text; previewCase: Text; children: ReactNode }) => (
    <section className="grid min-w-0 content-start gap-3" data-preview-case={previewCase}>
        <p className="m-0 text-caption font-regular wrap-anywhere text-text-base-tertiary">{label}</p>
        {children}
    </section>
);

const Preview = () => {
    const [message, setMessage] = useState('');
    return (
        <div className="grid gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <PreviewHeading>SubscriptionPromoCard · App · все варианты медиа и состояний</PreviewHeading>
            {PREVIEW_MEDIA.map((mediaType) => (
                <section key={mediaType} className="grid gap-5">
                    <PreviewHeading>{mediaType}</PreviewHeading>
                    <div className={PREVIEW_GRID}>
                        {PREVIEW_STATES.map((state) => (
                            <PreviewSample key={state} label={`${mediaType} · ${state}`} previewCase={mediaType + '/' + state}>
                                <SubscriptionPromoCard
                                    mediaType={mediaType}
                                    posters={PREVIEW_POSTERS}
                                    imageSrc={PREVIEW_IMAGE}
                                    imageAlt="Футболисты"
                                    subtitle={PREVIEW_SUBTITLE}
                                    state={state}
                                    onClick={() => setMessage('Открыта карточка')}
                                    onButtonClick={() => setMessage('Подробнее')}
                                />
                            </PreviewSample>
                        ))}
                    </div>
                </section>
            ))}
            <PreviewHeading>Компактная цена · 24px</PreviewHeading>
            <SubscriptionPromoCard
                title="Яндекс Плюс"
                brand="yandexPlus"
                posters={PREVIEW_POSTERS}
                subtitle={PREVIEW_SUBTITLE}
                buttonSize={24}
                buttonText="449 ₽ в месяц"
            />
            <PreviewHeading>Кнопка × дополнительный логотип × описание</PreviewHeading>
            <div className={PREVIEW_GRID}>
                {[false, true].flatMap((hasButton) =>
                    [false, true].flatMap((extra) =>
                        [false, true].map((hasSubtitle) => (
                            <PreviewSample
                                key={[hasButton, extra, hasSubtitle].join('-')}
                                label={`button=${hasButton} · extraLogo=${extra} · subtitle=${hasSubtitle}`}
                                previewCase={'options/' + [hasButton, extra, hasSubtitle].join('/')}
                            >
                                <SubscriptionPromoCard
                                    posters={PREVIEW_POSTERS}
                                    hasButton={hasButton}
                                    extraBrand={extra ? 'start' : undefined}
                                    subtitle={hasSubtitle ? PREVIEW_SUBTITLE : undefined}
                                    onClick={() => setMessage('Карточка с параметрами')}
                                />
                            </PreviewSample>
                        )),
                    ),
                )}
                <PreviewSample label="Без логотипов" previewCase="logos/none">
                    <SubscriptionPromoCard
                        posters={PREVIEW_POSTERS}
                        subscriptionLogo={null}
                        extraSubscriptionLogo={null}
                        subtitle={PREVIEW_SUBTITLE}
                    />
                </PreviewSample>
                <PreviewSample label="Логотипы через слоты · SubscriptionBadge из DS" previewCase="logos/custom">
                    <SubscriptionPromoCard
                        posters={PREVIEW_POSTERS}
                        subtitle={PREVIEW_SUBTITLE}
                        buttonText="Подключить"
                        subscriptionLogo={<SubscriptionBadge brand="reposition_ivi" size="zellu" />}
                        extraSubscriptionLogo={<SubscriptionBadge brand="start" size="zellu" />}
                    />
                </PreviewSample>
            </div>
            <p role="status" className="m-0 text-caption font-regular text-text-base-tertiary">
                {message || 'Основная карточка и её кнопка доступны для проверки.'}
            </p>
        </div>
    );
};

export type { SubscriptionPromoCardProps };
export { SubscriptionPromoCard };
export { Preview as SubscriptionPromoCardPreview };
