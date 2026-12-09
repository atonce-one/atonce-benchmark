Part, not a section. One quick-action plank, plain, with an icon, or with a picture breaking the top edge; not the grid.
Do not confuse it with QuickActionGrid or with an ordinary Button.
Copy one of these:
- Empty · with subtitle — <QuickActionPlank />.
- Vector · QR code — <QuickActionPlank assetType="vector" />.
- Vector · custom icon — <QuickActionPlank assetType="vector" icon={<PaymentIcon name="gift" size={32} color="currentColor" />} />.
- Raster — <QuickActionPlank assetType="raster" title="Быстрое действие" subtitle="Краткое описание быстрого действия" imageSrc="/asset-manager/ivi/ios/files/images/gift.png" imageAlt="Подарок" />.
- Disabled — <QuickActionPlank state="disabled" />.
- Full width — <QuickActionPlank fullWidth />.

## Use

`window.Ivi.QuickActionPlank`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Empty · with subtitle
<QuickActionPlank title="Быстрое действие" subtitle="Краткое описание быстрого действия" />

// Vector · QR code
<QuickActionPlank assetType="vector" title="Вход по коду" subtitle="Подключить устройство" />

// Vector · custom icon
(
            <QuickActionPlank
                assetType="vector"
                title="Подарить подписку"
                subtitle="Выберите подарок"
                icon={<PaymentIcon name="gift" size={32} color="currentColor" className="text-text-base-secondary" />}
            />
        )

// Raster
(
            <QuickActionPlank
                assetType="raster"
                title="Быстрое действие"
                subtitle="Краткое описание быстрого действия"
                imageSrc="/asset-manager/ivi/ios/files/images/gift.png"
                imageAlt="Подарок"
            />
        )

// Pressed
<QuickActionPlank assetType="vector" state="pressed" title="Быстрое действие" subtitle="Краткое описание" />

// Disabled
<QuickActionPlank state="disabled" title="Недоступно" subtitle="Действие сейчас недоступно" />

// Full width
<QuickActionPlank fullWidth title="Поделиться подпиской" subtitle="4 человека могут смотреть вместе с вами" />
```

## Props

```ts
type QuickActionPlankAssetType = 'empty' | 'vector' | 'raster';

type QuickActionPlankState = 'idle' | 'pressed' | 'disabled';

type QuickActionPlankProps = {
    title?: Text;
    subtitle?: Text;
    assetType?: QuickActionPlankAssetType;
    icon?: ReactNode;
    imageSrc?: ImagePath;
    imageAlt?: Text;
    state?: QuickActionPlankState;
    onClick?: () => void;
    fullWidth?: boolean;
    className?: Text;
};
```
