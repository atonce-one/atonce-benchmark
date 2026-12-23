Section. A headed row of app-icon choices; not one avatar tile and not the account switcher.
A heading plus a row of AvatarPillar tiles. Do not use a bare avatar, and do not use it for the account switch in ProfileHeader.
Copy one of these:
- With counter — <AppIconPicker count={8} items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, {id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png'}, {id: 'lada', label: 'Лада Голд', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-gold.png'}, {id: 'mono', label: 'Монохром', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-mono.png.png'}, ]} />.
- Another icon selected — <AppIconPicker header="Выбрана другая иконка" defaultValue="dark" items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, {id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png'}, ]} />.
- One option unavailable — <AppIconPicker header="Недоступный вариант" items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, {id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png', disabled: true,}, ]} />.
- Disabled — <AppIconPicker header="Недоступен весь выбор" disabled items={[ {id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png'}, {id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png'}, ]} />.
- Empty — <AppIconPicker count={0} />.

## Use

`window.Ivi.AppIconPicker`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// With counter
(
            <AppIconPicker
                count={8}
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                    { id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png' },
                    { id: 'lada', label: 'Лада Голд', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-gold.png' },
                    { id: 'mono', label: 'Монохром', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-mono.png.png' },
                ]}
            />
        )

// Another icon selected
(
            <AppIconPicker
                header="Выбрана другая иконка"
                defaultValue="dark"
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                    { id: 'officer', label: 'Разрешите обратиться', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png' },
                ]}
            />
        )

// One option unavailable
(
            <AppIconPicker
                header="Недоступный вариант"
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                    {
                        id: 'officer',
                        label: 'Разрешите обратиться',
                        imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-green.png',
                        disabled: true,
                    },
                ]}
            />
        )

// Disabled
(
            <AppIconPicker
                header="Недоступен весь выбор"
                disabled
                items={[
                    { id: 'primary', label: 'Основная', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-new.png' },
                    { id: 'dark', label: 'Потемнее', imageSrc: '/asset-manager/ivi/ios/files/images/avatarpillar/avatarpillar_ivi-dark.png' },
                ]}
            />
        )

// Empty
<AppIconPicker header="Пустой список" count={0} />
```

## Props

```ts
type SidePadding = 'Default' | 'None' | 'Escape';

type AppIconPickerItem = {
    id: Text;
    label: Text;
    imageSrc: ImagePath;
    disabled?: boolean;
};

type AppIconPickerProps = {
    items?: AppIconPickerItem[];
    children?: ReactNode;
    header?: Text;
    count?: number;
    value?: Text;
    defaultValue?: Text;
    onChange?: (id: string) => void;
    disabled?: boolean;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SidePadding;
    className?: Text;
};

type PillarElement = ReactElement<ComponentProps<typeof AvatarPillar>>;
```
