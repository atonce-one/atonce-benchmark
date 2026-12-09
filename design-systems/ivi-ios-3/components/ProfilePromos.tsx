import { BrickTile } from './BrickTile';
import { Section } from './Section';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type ProfilePromoItem = {
    header: Text;
    subheader?: Text;
    backgroundImage?: ImagePath;
    hasIcon?: boolean;
    iconSrc?: ImagePath;
    textBadge?: Text;
};

type ProfilePromosProps = {
    items?: ProfilePromoItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const profilePromosDefaultItems: ProfilePromoItem[] = [
    {
        header: "Share Your Plan",
        subheader: "2 spots left",
        backgroundImage: "/asset-manager/ivi/ios/files/profile_images/640x320",
        textBadge: "free",
    },
    {
        header: "All Plans",
        subheader: "Active plans available",
        hasIcon: true,
        iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg",
    },
    {
        header: "Promo Code",
        subheader: "Redeem",
        hasIcon: true,
        iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg",
    },
];

/**
 * Section. A column of promo tiles on the profile (share a plan, all plans, a promo code); not one promo card from the catalogue.
 * The tile inside is BrickTile. Do not confuse it with PromoCard.
 * Copy one of these:
 * - Share · plans · promo code — <ProfilePromos />.
 * - Icons only — <ProfilePromos items={[ {header: "Все подписки", subheader: "Доступны активные подписки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg"}, {header: "Промокод", subheader: "Активировать", iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg"}, ]} />.
 * @labels ivi, section
 */
const ProfilePromos = ({ items = profilePromosDefaultItems, spacingTop = 0, spacingBottom = 4 }: ProfilePromosProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
        <div className="flex flex-col gap-2 *:w-full">
            {items.map((item, index) => (
                <BrickTile
                    key={index}
                    size="grysho"
                    header={item.header}
                    subheader={item.subheader}
                    backgroundImage={item.backgroundImage}
                    hasIcon={item.hasIcon ?? Boolean(item.iconSrc)}
                    iconSrc={item.iconSrc}
                    textBadge={item.textBadge}
                />
            ))}
        </div>
    </Section>
);

export const profilePromosMeta = {
    items: { label: 'Promos' },
} satisfies PropMeta<ProfilePromosProps>;

export const profilePromosVariants = [
    { name: 'Share · plans · promo code', element: <ProfilePromos /> },
    {
        name: 'Russian copy',
        element: (
            <ProfilePromos
                items={[
                    {
                        header: "Поделиться подпиской",
                        subheader: "Осталось 2 места",
                        backgroundImage: "/asset-manager/ivi/ios/files/profile_images/640x320",
                        textBadge: "бесплатно",
                    },
                    {
                        header: "Все подписки",
                        subheader: "Доступны активные подписки",
                        iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg",
                    },
                    {
                        header: "Промокод",
                        subheader: "Активировать",
                        iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg",
                    },
                ]}
            />
        ),
    },
    {
        name: 'Icons only',
        element: (
            <ProfilePromos
                items={[
                    { header: "Все подписки", subheader: "Доступны активные подписки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg" },
                    { header: "Промокод", subheader: "Активировать", iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg" },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <ProfilePromos />
    </div>
);

export { ProfilePromos };
export { Preview as ProfilePromosPreview };
