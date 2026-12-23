Section. A two-column grid of profile tiles (accounts, purchases, watchlist, history); not one settings row.
Do not replace it with one Cell, and do not use the promo column ProfilePromos.
Copy one of these:
- Full menu — <ProfileMenu />.
- Short menu — <ProfileMenu items={[ {title: "Вход по коду", iconSrc: "/asset-manager/ivi/ios/files/profile_images/smartTv_32.svg"}, {title: "Помощь", iconSrc: "/asset-manager/ivi/ios/files/profile_images/support_32.svg"}, ]} />.

## Use

`window.Ivi.ProfileMenu`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Full menu
<ProfileMenu />

// Russian copy
(
            <ProfileMenu
                items={[
                    { title: "Мои аккаунты", iconSrc: "/asset-manager/ivi/ios/files/profile_images/avatar_32.svg" },
                    { title: "Покупки", iconSrc: "/asset-manager/ivi/ios/files/profile_images/payment_32.svg" },
                    { title: "Смотреть позже", iconSrc: "/asset-manager/ivi/ios/files/profile_images/favorite_32.svg" },
                    { title: "История просмотров", iconSrc: "/asset-manager/ivi/ios/files/profile_images/history_32.svg" },
                    { title: "Мои устройства", iconSrc: "/asset-manager/ivi/ios/files/profile_images/anyDev_32.svg" },
                    { title: "Способы оплаты", iconSrc: "/asset-manager/ivi/ios/files/profile_images/card_32.svg" },
                ]}
            />
        )

// Short menu
(
            <ProfileMenu
                items={[
                    { title: "Вход по коду", iconSrc: "/asset-manager/ivi/ios/files/profile_images/smartTv_32.svg" },
                    { title: "Помощь", iconSrc: "/asset-manager/ivi/ios/files/profile_images/support_32.svg" },
                ]}
            />
        )
```

## Props

```ts
type ProfileMenuItem = {
    title: Text;
    iconSrc: ImagePath;
};

type ProfileMenuProps = {
    items?: ProfileMenuItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
