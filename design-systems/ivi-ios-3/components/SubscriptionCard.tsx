import type { ReactNode } from 'react';
import { Button } from './Button';
import { PosterApp } from './PosterApp';
import { SubscriptionBadge } from './SubscriptionBadge';
import { TextBadge } from './TextBadge';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Text } from './types';

type SubscriptionBadgeItem = {
    brand: "ivi" | "amediateka" | "paramount" | "start" | "currency_ruble" | "tv" | "pull" | "reposition_ivi" | "kinopoisk" | "yandexPlus";
    style?: "brand" | "white" | "dark" | "transparent" | "linus" | "azom" | "gwyn" | "danika";
};

type StatusType = "noStatus" | "active" | "unactive";
type AvailabilityType = "available" | "unavailable";

type PosterItem = {
    imageSrc: ImagePath;
    alt?: Text;
};

type SubscriptionCardProps = {
    title: Text;
    description: Multiline;
    status?: StatusType;
    availability?: AvailabilityType;
    statusText?: Text;
    showPosterBlock?: boolean;
    posters?: PosterItem[];
    showSubscriptionBadges?: boolean;
    subscriptionBadges?: SubscriptionBadgeItem[];
    showTextBadges?: boolean;
    textBadges?: Text[];
    showButton?: boolean;
    buttonText?: Text;
    buttonStyle?: "primary" | "player" | "kioshi" | "iekichi";
    showSecondButton?: boolean;
    secondButtonText?: Text;
    onButtonClick?: () => void;
    onSecondButtonClick?: () => void;
    className?: Text;
};

const CARD_CLASS: Record<AvailabilityType, string> = {
    available: 'gap-4 bg-surface-base-weak-plate',
    unavailable: 'gap-8 bg-subscription-card-unavailable-bg',
};

const BULB_CLASS = {
    active: 'bg-surface-success-primary shadow-subscription-card-bulb-active',
    unactive: 'bg-surface-brand-primary shadow-subscription-card-bulb-inactive',
};

/**
 * Part, not a section. One subscription bundle card: brand badges, status, feature chips and actions; not the subscriptions shelf.
 * It sits in MySubscriptions or MoreSubscriptions. Do not take the whole shelf.
 * Copy one of these:
 * - Default — <SubscriptionCard title="ivi" description="Фильмы, сериалы и мультфильмы без рекламы в 4K." subscriptionBadges={[{brand: "ivi"}]} textBadges={["4K", "Без рекламы", "Скачивание"]} buttonText="Подключить" />.
 * - Active · two buttons — <SubscriptionCard title="ivi + Amediateka" description="Подписка действует до 12 августа 2026 года." status="active" subscriptionBadges={[{brand: "ivi"}, {brand: "amediateka"}]} textBadges={["Сериалы HBO"]} showSecondButton buttonText="Продлить" secondButtonText="Управлять" />.
 * - Expired — <SubscriptionCard title="Кинопоиск" description="Подписка истекла. Возобновите, чтобы продолжить смотреть." status="unactive" subscriptionBadges={[{brand: "kinopoisk", style: "transparent"}]} buttonStyle="primary" buttonText="Возобновить" />.
 * - With posters — <SubscriptionCard title="ivi + Amediateka" description="Расширенный каталог" status="unactive" statusText="приостановлена 13 июля 2024" showPosterBlock posters={[ {imageSrc: "/asset-manager/ivi/ios/files/posters/sklif.jpg", alt: "Склиф"}, {imageSrc: "/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg", alt: "Золотое дно"}, {imageSrc: "/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg", alt: "Оперативная память"}, ]} subscriptionBadges={[{brand: "ivi", style: "brand"}, {brand: "amediateka", style: "white"}]} textBadges={["Премиальные сериалы", "Новинки"]} buttonStyle="primary" buttonText="Подключить от 299 ₽ в месяц" />.
 * - Unavailable — <SubscriptionCard title="Paramount+" description="Подписка временно недоступна в вашем регионе." availability="unavailable" subscriptionBadges={[{brand: "paramount"}]} />.
 * - Payment failed · grace period — <SubscriptionCard title="Иви" description="Доступ сохранится до 12 декабря. Обновите карту, чтобы не прерывать просмотр." status="unactive" statusText="не удалось списать 399 ₽ · осталось 3 дня" subscriptionBadges={[{brand: "ivi", style: "brand"}]} showSecondButton secondButtonText="Обновить оплату" buttonText="Другие тарифы" />.
 * - Cancelled · active until end of period — <SubscriptionCard title="Иви" description="Автопродление отключено. Все фильмы и сериалы доступны до конца оплаченного периода." status="active" statusText="отменена · действует до 12 декабря" subscriptionBadges={[{brand: "ivi", style: "brand"}]} buttonStyle="primary" buttonText="Возобновить за 399 ₽" />.
 * - Trial — <SubscriptionCard title="Иви" description="Потом 399 ₽ в месяц. Отключить можно в любой момент." status="active" statusText="пробный период до 14 октября" subscriptionBadges={[{brand: "ivi", style: "brand"}]} textBadges={["Фильмы", "Сериалы", "Детям"]} buttonText="Управлять" />.
 * @labels ivi, component
 */
const SubscriptionCard = ({
    title,
    description,
    status = "noStatus",
    availability = "available",
    statusText = "",
    showPosterBlock = false,
    posters = [],
    showSubscriptionBadges = true,
    subscriptionBadges = [],
    showTextBadges = true,
    textBadges = [],
    showButton = true,
    buttonText = "Подключить",
    buttonStyle = "player",
    showSecondButton = false,
    secondButtonText = "Управлять",
    onButtonClick,
    onSecondButtonClick,
    className = "",
}: SubscriptionCardProps) => {
    const isUnavailable = availability === "unavailable";
    const hasStatus = status === "active" || status === "unactive";
    const renderPosterBlock = () => {
        if (!showPosterBlock || posters.length === 0) return null;
        return (
            <div className="relative -mx-4 h-subscription-card-posters overflow-hidden">
                <div className="flex h-full snap-x snap-mandatory gap-3 overflow-x-auto px-4 scrollbar-none">
                    {posters.map((poster, index) => (
                        <PosterApp
                            key={index}
                            imageSrc={poster.imageSrc}
                            alt={poster.alt}
                            width={115}
                            className="h-full snap-start *:rounded-lg"
                        />
                    ))}
                </div>
                <div className="pointer-events-none absolute inset-y-0 left-0 z-2 w-4 bg-surface-base-weak-plate" />
                <div className="pointer-events-none absolute inset-y-0 left-4 z-2 w-12 bg-subscription-card-fade-left" />
                <div className="pointer-events-none absolute inset-y-0 right-4 z-2 w-12 bg-subscription-card-fade-right" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-2 w-4 bg-surface-base-weak-plate" />
            </div>
        );
    };
    const renderSubscriptionBadges = () => {
        if (!showSubscriptionBadges || subscriptionBadges.length === 0) return null;
        return (
            <div className="flex h-8 shrink-0 items-start justify-end gap-1">
                {subscriptionBadges.map((badge, index) => (
                    <SubscriptionBadge key={index} brand={badge.brand} style={badge.style || "brand"} size="32" />
                ))}
            </div>
        );
    };
    const renderTextBadges = () => {
        if (!showTextBadges || textBadges.length === 0) return null;
        return (
            <div className="flex w-full flex-wrap gap-1">
                {textBadges.map((badge, index) => (
                    <TextBadge key={index} size="medium" variant="rolin" label={badge} />
                ))}
            </div>
        );
    };
    const renderStatusIndicator = () => {
        if (!hasStatus) return null;
        const isActive = status === "active";
        return (
            <div className="mb-2 flex w-full items-center gap-2">
                <div className={`size-2.5 shrink-0 rounded-full ${BULB_CLASS[isActive ? 'active' : 'unactive']}`} />
                <span className="flex-1 text-body font-regular text-text-base-tertiary">
                    {statusText || (isActive ? "активна" : "истекла")}
                </span>
            </div>
        );
    };
    const renderButtons = () => {
        if (!showButton || isUnavailable) return null;
        return (
            <div className="flex w-full flex-col gap-3 pt-4">
                {showSecondButton && (
                    <Button style="primary" size={40} fullWidth onClick={onSecondButtonClick} label={secondButtonText} />
                )}
                <Button style={buttonStyle} size={40} fullWidth onClick={onButtonClick} label={buttonText} />
            </div>
        );
    };
    return (
        <div className={`relative flex w-full flex-col overflow-hidden rounded-lg p-4 font-sans ${CARD_CLASS[availability]} ${className}`}>
            {renderPosterBlock()}
            <div className="flex w-full flex-col gap-5">
                <div className="flex w-full flex-col gap-1">
                    <div className={`flex w-full items-center gap-3 ${isUnavailable ? 'opacity-32' : ''}`}>
                        <h3 className="m-0 min-w-0 flex-1 text-subtitle font-bold text-text-base-primary">{title}</h3>
                        {renderSubscriptionBadges()}
                    </div>
                    {hasStatus && renderStatusIndicator()}
                    <p className="m-0 w-full text-body font-regular text-text-base-primary">{description}</p>
                </div>
                {renderTextBadges()}
            </div>
            {renderButtons()}
        </div>
    );
};

export const subscriptionCardMeta = {
    showPosterBlock: { hidden: true },
    showSubscriptionBadges: { hidden: true },
    showTextBadges: { hidden: true },
    showButton: { hidden: true },
    showSecondButton: { hidden: true },
    onButtonClick: { hidden: true },
    onSecondButtonClick: { hidden: true },
    className: { hidden: true },
    posters: { hideable: true, label: 'Posters' },
    subscriptionBadges: { hideable: true, label: 'Brands' },
    textBadges: { hideable: true, label: 'Chips' },
    statusText: { hideable: true, label: 'Status' },
    secondButtonText: { hideable: true, label: 'Second button' },
    buttonText: { label: 'Button' },
} satisfies PropMeta<SubscriptionCardProps>;

export const subscriptionCardVariants = [
    {
        name: 'Default',
        element: (
            <SubscriptionCard
                title="ivi"
                description="Фильмы, сериалы и мультфильмы без рекламы в 4K."
                subscriptionBadges={[{ brand: "ivi" }]}
                textBadges={["4K", "Без рекламы", "Скачивание"]}
                buttonText="Подключить"
            />
        ),
    },
    {
        name: 'Active · two buttons',
        element: (
            <SubscriptionCard
                title="ivi + Amediateka"
                description="Подписка действует до 12 августа 2026 года."
                status="active"
                subscriptionBadges={[{ brand: "ivi" }, { brand: "amediateka" }]}
                textBadges={["Сериалы HBO"]}
                showSecondButton
                buttonText="Продлить"
                secondButtonText="Управлять"
            />
        ),
    },
    {
        name: 'Expired',
        element: (
            <SubscriptionCard
                title="Кинопоиск"
                description="Подписка истекла. Возобновите, чтобы продолжить смотреть."
                status="unactive"
                subscriptionBadges={[{ brand: "kinopoisk", style: "danika" }]}
                buttonStyle="primary"
                buttonText="Возобновить"
            />
        ),
    },
    {
        name: 'With posters',
        element: (
            <SubscriptionCard
                title="ivi + Amediateka"
                description="Расширенный каталог"
                status="unactive"
                statusText="приостановлена 13 июля 2024"
                showPosterBlock
                posters={[
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/sklif.jpg", alt: "Склиф" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg", alt: "Золотое дно" },
                    { imageSrc: "/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg", alt: "Оперативная память" },
                ]}
                subscriptionBadges={[{ brand: "ivi", style: "linus" }, { brand: "amediateka", style: "azom" }]}
                textBadges={["Премиальные сериалы", "Новинки"]}
                buttonStyle="primary"
                buttonText="Подключить от 299 ₽ в месяц"
            />
        ),
    },
    {
        name: 'Unavailable',
        element: (
            <SubscriptionCard
                title="Paramount+"
                description="Подписка временно недоступна в вашем регионе."
                availability="unavailable"
                subscriptionBadges={[{ brand: "paramount" }]}
            />
        ),
    },
    {
        name: 'Payment failed · grace period',
        element: (
            <SubscriptionCard
                title="Иви"
                description="Доступ сохранится до 12 декабря. Обновите карту, чтобы не прерывать просмотр."
                status="unactive"
                statusText="не удалось списать 399 ₽ · осталось 3 дня"
                subscriptionBadges={[{ brand: "ivi", style: "linus" }]}
                showSecondButton
                secondButtonText="Обновить оплату"
                buttonText="Другие тарифы"
            />
        ),
    },
    {
        name: 'Cancelled · active until end of period',
        element: (
            <SubscriptionCard
                title="Иви"
                description="Автопродление отключено. Все фильмы и сериалы доступны до конца оплаченного периода."
                status="active"
                statusText="отменена · действует до 12 декабря"
                subscriptionBadges={[{ brand: "ivi", style: "linus" }]}
                buttonStyle="primary"
                buttonText="Возобновить за 399 ₽"
            />
        ),
    },
    {
        name: 'Trial',
        element: (
            <SubscriptionCard
                title="Иви"
                description="Потом 399 ₽ в месяц. Отключить можно в любой момент."
                status="active"
                statusText="пробный период до 14 октября"
                subscriptionBadges={[{ brand: "ivi", style: "linus" }]}
                textBadges={["Фильмы", "Сериалы", "Детям"]}
                buttonText="Управлять"
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewSection = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{label}</span>
        {children}
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
        <PreviewSection label="Default">
            <SubscriptionCard
                title="ivi"
                description="Фильмы, сериалы и мультфильмы без рекламы в 4K."
                subscriptionBadges={[{ brand: "ivi" }]}
                textBadges={["4K", "Без рекламы", "Скачивание"]}
                buttonText="Подключить"
            />
        </PreviewSection>
        <PreviewSection label="Active">
            <SubscriptionCard
                title="ivi + Amediateka"
                description="Подписка действует до 12 августа 2026 года."
                status="active"
                subscriptionBadges={[{ brand: "ivi" }, { brand: "amediateka" }]}
                textBadges={["Сериалы HBO"]}
                showSecondButton
                buttonText="Продлить"
                secondButtonText="Управлять"
            />
        </PreviewSection>
        <PreviewSection label="Expired">
            <SubscriptionCard
                title="Кинопоиск"
                description="Подписка истекла. Возобновите, чтобы продолжить смотреть."
                status="unactive"
                subscriptionBadges={[{ brand: "kinopoisk", style: "danika" }]}
                buttonStyle="primary"
                buttonText="Возобновить"
            />
        </PreviewSection>
        <PreviewSection label="Unavailable">
            <SubscriptionCard
                title="Paramount+"
                description="Подписка временно недоступна в вашем регионе."
                availability="unavailable"
                subscriptionBadges={[{ brand: "paramount" }]}
            />
        </PreviewSection>
    </div>
);

export { SubscriptionCard };
export { Preview as SubscriptionCardPreview };
