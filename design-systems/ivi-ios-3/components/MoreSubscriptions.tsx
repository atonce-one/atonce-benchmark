import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import { SubscriptionCard } from './SubscriptionCard';
import { SubscriptionPromoCard } from './SubscriptionPromoCard';
import type { SubscriptionPromoCardProps } from './SubscriptionPromoCard';
import type { ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from './types';

type SubscriptionBrand =
    | "ivi"
    | "amediateka"
    | "paramount"
    | "start"
    | "currency_ruble"
    | "tv"
    | "pull"
    | "reposition_ivi"
    | "kinopoisk"
    | "yandexPlus";

type SubscriptionBadgeStyle = "brand" | "white" | "dark" | "transparent" | "linus" | "azom" | "gwyn" | "danika";

type SubscriptionStatus = "noStatus" | "active" | "unactive";

type SubscriptionButtonStyle = "primary" | "player" | "kioshi" | "iekichi";

type SubscriptionBadgeItem = {
    brand: SubscriptionBrand;
    style?: SubscriptionBadgeStyle;
};

type PosterItem = {
    imageSrc: ImagePath;
    alt?: Text;
};

type MoreSubscriptionCard = {
    title: Text;
    description: Multiline;
    status?: SubscriptionStatus;
    statusText?: Text;
    subscriptionBadges?: SubscriptionBadgeItem[];
    textBadges?: Text[];
    showButton?: boolean;
    buttonText?: Text;
    buttonStyle?: SubscriptionButtonStyle;
    showPosterBlock?: boolean;
    posters?: PosterItem[];
};

type MoreSubscriptionsProps = {
    layout?: 'list' | 'carousel';
    promoCards?: SubscriptionPromoCardProps[];
    header?: Text;
    subheader?: Text;
    cards?: MoreSubscriptionCard[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const moreSubscriptionsDefaultCards: MoreSubscriptionCard[] = [
    {
        title: "IVI + HBO Max",
        description: "Extended catalog",
        status: "unactive",
        statusText: "paused July 13, 2024",
        showPosterBlock: true,
        posters: [
            { imageSrc: "/asset-manager/ivi/ios/files/posters/sklif.jpg" },
            { imageSrc: "/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg" },
            { imageSrc: "/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg" },
        ],
        subscriptionBadges: [
            { brand: "ivi", style: "linus" },
            { brand: "amediateka", style: "azom" },
        ],
        textBadges: ["Premium series", "Premium movies", "New Releases", "Top Picks", "All IVI perks"],
        showButton: true,
        buttonText: "Upgrade from $2.99 / mo",
        buttonStyle: "primary",
    },
    {
        title: "HBO Max",
        description: "New series, seasons, and movies from top studios and networks: crime, drama, comedy, and romance.",
        status: "noStatus",
        subscriptionBadges: [{ brand: "amediateka", style: "azom" }],
        textBadges: ["Premium series", "Premium movies", "Top Picks", "New Releases"],
        showButton: true,
        buttonText: "Add for $3.99 / mo",
        buttonStyle: "player",
    },
    {
        title: "Start",
        description: "Additional series catalog",
        status: "unactive",
        statusText: "expired August 17, 2025",
        subscriptionBadges: [{ brand: "start", style: "azom" }],
        textBadges: ["Originals", "Featured films", "New Releases", "Top Picks"],
        showButton: true,
        buttonText: "Resume from $2.49 / mo",
        buttonStyle: "player",
    },
];

/**
 * Section. An upsell shelf: a heading over subscription or promo cards the user does not have yet; not the user's own subscriptions.
 * A heading plus cards of other plans. Do not confuse it with MySubscriptions, which shows plans the user already has.
 * Copy one of these:
 * - List of upsell cards — <MoreSubscriptions />.
 * - Promo carousel — <MoreSubscriptions layout="carousel" header="Больше сериалов и фильмов" subheader="Подключите подписку партнёра" promoCards={[ {title: 'Смотри только на Иви', subtitle: 'Оригинальные драмы, комедии, детский и семейный контент', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память'}, ],}, {title: 'Амедиатека', brand: 'amediateka', subtitle: 'Сериалы HBO и премьеры мировых студий', buttonText: 'Подключить', posters: [ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', alt: 'Алиса в стране чудес'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/clouds_2020.jpg', alt: 'Облака'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg', alt: 'Белорусский вокзал'}, ],}, ]} />.
 * @labels ivi, section
 */
const MoreSubscriptions = ({
    layout = 'list',
    promoCards = [],
    header = "More popular series and movies",
    subheader = "You can upgrade to an extended plan",
    cards = moreSubscriptionsDefaultCards,
    spacingTop = 0,
    spacingBottom = 6,
}: MoreSubscriptionsProps) => {
    if (layout === 'carousel')
        return (
            <Section sidePadding="None" spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
                <div className="px-3 pb-6">
                    <BlockHeader header={header} subheader={subheader} size="ferko" composition="chepWhite" />
                </div>
                <div className="flex items-start gap-5 overflow-x-auto overscroll-x-contain px-3 scrollbar-none">
                    {promoCards.map((card, index) => (
                        <SubscriptionPromoCard key={index} {...card} />
                    ))}
                </div>
            </Section>
        );
    return (
        <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="Small">
            <BlockHeader header={header} subheader={subheader} size="ferko" composition="chepWhite" arrowMode="none" />
            <div className="flex flex-col gap-4">
                {cards.map((card, index) => (
                    <SubscriptionCard
                        key={index}
                        title={card.title}
                        description={card.description}
                        status={card.status}
                        statusText={card.statusText}
                        subscriptionBadges={card.subscriptionBadges}
                        textBadges={card.textBadges}
                        showButton={card.showButton}
                        buttonText={card.buttonText}
                        buttonStyle={card.buttonStyle}
                        showPosterBlock={card.showPosterBlock}
                        posters={card.posters}
                    />
                ))}
            </div>
        </Section>
    );
};

export const moreSubscriptionsMeta = {
    promoCards: { hidden: true },
    header: { hideable: true },
    subheader: { hideable: true },
    cards: { label: 'Cards' },
} satisfies PropMeta<MoreSubscriptionsProps>;

export const moreSubscriptionsVariants = [
    { name: 'List of upsell cards', element: <MoreSubscriptions /> },
    {
        name: 'Promo carousel',
        element: (
            <MoreSubscriptions
                layout="carousel"
                header="Больше сериалов и фильмов"
                subheader="Подключите подписку партнёра"
                promoCards={[
                    {
                        title: 'Смотри только на Иви',
                        subtitle: 'Оригинальные драмы, комедии, детский и семейный контент',
                        posters: [
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg', alt: 'Склиф' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', alt: 'Золотое дно' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', alt: 'Оперативная память' },
                        ],
                    },
                    {
                        title: 'Амедиатека',
                        brand: 'amediateka',
                        subtitle: 'Сериалы HBO и премьеры мировых студий',
                        buttonText: 'Подключить',
                        posters: [
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', alt: 'Алиса в стране чудес' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/clouds_2020.jpg', alt: 'Облака' },
                            { imageSrc: '/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg', alt: 'Белорусский вокзал' },
                        ],
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <MoreSubscriptions />
    </div>
);

export { MoreSubscriptions };
export { Preview as MoreSubscriptionsPreview };
