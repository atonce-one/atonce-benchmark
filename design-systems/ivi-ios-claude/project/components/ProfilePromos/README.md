Section. A column of promo tiles on the profile (share a plan, all plans, a promo code); not one promo card from the catalogue.
The tile inside is BrickTile. Do not confuse it with PromoCard.
Copy one of these:
- Share · plans · promo code — <ProfilePromos />.
- Icons only — <ProfilePromos items={[ {header: "Все подписки", subheader: "Доступны активные подписки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg"}, {header: "Промокод", subheader: "Активировать", iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg"}, ]} />.

## Use

`window.Ivi.ProfilePromos`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Share · plans · promo code
<ProfilePromos />

// Russian copy
(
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
        )

// Icons only
(
            <ProfilePromos
                items={[
                    { header: "Все подписки", subheader: "Доступны активные подписки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/quality_32.svg" },
                    { header: "Промокод", subheader: "Активировать", iconSrc: "/asset-manager/ivi/ios/files/profile_images/certificate_32.svg" },
                ]}
            />
        )
```

## Props

```ts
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
```
