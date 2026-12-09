Part, not a section. One selectable avatar with a caption under it, for an app icon or an account; not the whole picker.
AppIconPicker is built from these tiles. Do not place the whole picker, and do not use a captionless Avatar.
Copy one of these:
- Idle — <AvatarPillar title="Основная" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" />.
- Selected — <AvatarPillar title="Выбран" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" selected />.
- Disabled — <AvatarPillar title="Недоступен" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" enabled={false} />.
- Circle · letter · 72 — <AvatarPillar title="Анна" letter="А" size={72} shape="circle" selected />.
- Small · 44 — <AvatarPillar title="Потемнее" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png" size={44} />.
- Without image — <AvatarPillar title="Без изображения" />.

## Use

`window.Ivi.AvatarPillar`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Idle
<AvatarPillar title="Основная" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" />

// Selected
(
            <AvatarPillar title="Выбран" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" selected />
        )

// Pressed
(
            <AvatarPillar title="Нажат" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png" pressed />
        )

// Disabled
(
            <AvatarPillar
                title="Недоступен"
                imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png"
                enabled={false}
            />
        )

// Circle · letter · 72
<AvatarPillar title="Анна" letter="А" size={72} shape="circle" selected />

// Small · 44
<AvatarPillar title="Потемнее" imageSrc="/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png" size={44} />

// Without image
<AvatarPillar title="Без изображения" />
```

## Props

```ts
type AvatarPillarSize = 44 | 56 | 72;

type AvatarPillarShape = 'rounded' | 'circle';

type AvatarPillarProps = {
    title: Text;
    imageSrc?: ImagePath;
    letter?: Text;
    size?: AvatarPillarSize;
    shape?: AvatarPillarShape;
    selected?: boolean;
    enabled?: boolean;
    pressed?: boolean;
    selectionMode?: 'toggle' | 'single';
    value?: Text;
    onClick?: () => void;
    onKeyDown?: KeyboardEventHandler<HTMLButtonElement>;
    tabIndex?: number;
    className?: Text;
};
```
