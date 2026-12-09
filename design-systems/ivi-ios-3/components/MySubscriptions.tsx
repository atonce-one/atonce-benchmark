import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import { SubscriptionCard } from './SubscriptionCard';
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

type MySubscriptionCard = {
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

type MySubscriptionsProps = {
    header?: Text;
    cards?: MySubscriptionCard[];
    emptyTitle?: Text;
    emptyDescription?: Multiline;
    emptyButtonText?: Text;
    onEmptyButtonClick?: () => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const mySubscriptionsDefaultCards: MySubscriptionCard[] = [
    {
        title: "IVI Plan",
        description: "For all your devices. Full IVI catalog. Stream on up to 5 devices.",
        status: "active",
        statusText: "active",
        subscriptionBadges: [{ brand: "ivi", style: "linus" }],
        textBadges: ["Movies", "Series", "Kids", "New Releases"],
        showButton: true,
        buttonText: "Manage",
        buttonStyle: "player",
    },
];

/**
 * Section. My subscriptions: a heading over the cards the user already has; not an upsell of other plans.
 * A heading and the cards of connected services. Do not use it as a shelf of plans the user does not have.
 * Copy one of these:
 * - One active plan — <MySubscriptions />.
 * - No subscriptions · upsell — <MySubscriptions cards={[]} />.
 * - Active and expired — <MySubscriptions header="Мои подписки" cards={[ {title: "Иви", description: "Фильмы, сериалы и мультфильмы без рекламы на 5 устройствах.", status: "active", statusText: "активна до 12 августа", subscriptionBadges: [{brand: "ivi", style: "brand"}], textBadges: ["Фильмы", "Сериалы", "Детям"], buttonText: "Управлять",}, {title: "Амедиатека", description: "Сериалы HBO и премьеры мировых студий.", status: "unactive", statusText: "истекла 17 августа 2025", subscriptionBadges: [{brand: "amediateka", style: "white"}], buttonText: "Возобновить", buttonStyle: "primary",}, ]} /> (status active or unactive).
 * - Trial and cancelled — <MySubscriptions header="Мои подписки" cards={[ {title: "Иви", description: "Потом 399 ₽ в месяц. Отключить можно в любой момент.", status: "active", statusText: "пробный период до 14 октября", subscriptionBadges: [{brand: "ivi", style: "brand"}], buttonText: "Управлять",}, {title: "Амедиатека", description: "Автопродление отключено, доступ сохранится до конца периода.", status: "active", statusText: "отменена · действует до 20 октября", subscriptionBadges: [{brand: "amediateka", style: "white"}], buttonText: "Возобновить", buttonStyle: "primary",}, ]} /> (status active).
 * @labels ivi, section
 */
const MySubscriptions = ({
    header = "My Subscriptions",
    cards = mySubscriptionsDefaultCards,
    emptyTitle = "No subscriptions yet",
    emptyDescription = "Subscribe to ivi to watch films and series without ads on all your devices.",
    emptyButtonText = "Choose a plan",
    onEmptyButtonClick,
    spacingTop = 0,
    spacingBottom = 8,
}: MySubscriptionsProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="Small">
        <BlockHeader header={header} size="ferko" composition="tebhat" arrowMode="none" />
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
            {cards.length === 0 && (
                <SubscriptionCard
                    title={emptyTitle}
                    description={emptyDescription}
                    buttonText={emptyButtonText}
                    buttonStyle="primary"
                    onButtonClick={onEmptyButtonClick}
                />
            )}
        </div>
    </Section>
);

export const mySubscriptionsMeta = {
    header: { hideable: true },
    cards: { label: 'Subscriptions' },
    emptyTitle: { label: 'Empty title' },
    emptyDescription: { label: 'Empty description' },
    emptyButtonText: { label: 'Empty button' },
    onEmptyButtonClick: { hidden: true },
} satisfies PropMeta<MySubscriptionsProps>;

export const mySubscriptionsVariants = [
    { name: 'One active plan', element: <MySubscriptions /> },
    {
        name: 'No subscriptions · upsell',
        element: (
            <MySubscriptions
                header="Мои подписки"
                cards={[]}
                emptyTitle="Подписок пока нет"
                emptyDescription="Подключите Иви, чтобы смотреть фильмы и сериалы без рекламы на всех устройствах."
                emptyButtonText="Попробовать 7 дней бесплатно"
            />
        ),
    },
    {
        name: 'Active and expired',
        element: (
            <MySubscriptions
                header="Мои подписки"
                cards={[
                    {
                        title: "Иви",
                        description: "Фильмы, сериалы и мультфильмы без рекламы на 5 устройствах.",
                        status: "active",
                        statusText: "активна до 12 августа",
                        subscriptionBadges: [{ brand: "ivi", style: "linus" }],
                        textBadges: ["Фильмы", "Сериалы", "Детям"],
                        buttonText: "Управлять",
                    },
                    {
                        title: "Амедиатека",
                        description: "Сериалы HBO и премьеры мировых студий.",
                        status: "unactive",
                        statusText: "истекла 17 августа 2025",
                        subscriptionBadges: [{ brand: "amediateka", style: "azom" }],
                        buttonText: "Возобновить",
                        buttonStyle: "primary",
                    },
                ]}
            />
        ),
    },
    {
        name: 'Payment failed',
        element: (
            <MySubscriptions
                header="Мои подписки"
                cards={[
                    {
                        title: "Иви",
                        description: "Доступ сохранится до 12 декабря. Обновите карту, чтобы не прерывать просмотр.",
                        status: "unactive",
                        statusText: "не удалось списать 399 ₽ · осталось 3 дня",
                        subscriptionBadges: [{ brand: "ivi", style: "linus" }],
                        buttonText: "Обновить оплату",
                        buttonStyle: "primary",
                    },
                    {
                        title: "Амедиатека",
                        description: "Сериалы HBO и премьеры мировых студий.",
                        status: "active",
                        statusText: "активна до 3 января",
                        subscriptionBadges: [{ brand: "amediateka", style: "azom" }],
                        buttonText: "Управлять",
                    },
                ]}
            />
        ),
    },
    {
        name: 'Trial and cancelled',
        element: (
            <MySubscriptions
                header="Мои подписки"
                cards={[
                    {
                        title: "Иви",
                        description: "Потом 399 ₽ в месяц. Отключить можно в любой момент.",
                        status: "active",
                        statusText: "пробный период до 14 октября",
                        subscriptionBadges: [{ brand: "ivi", style: "linus" }],
                        buttonText: "Управлять",
                    },
                    {
                        title: "Амедиатека",
                        description: "Автопродление отключено, доступ сохранится до конца периода.",
                        status: "active",
                        statusText: "отменена · действует до 20 октября",
                        subscriptionBadges: [{ brand: "amediateka", style: "azom" }],
                        buttonText: "Возобновить",
                        buttonStyle: "primary",
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <MySubscriptions />
    </div>
);

export { MySubscriptions };
export { Preview as MySubscriptionsPreview };
