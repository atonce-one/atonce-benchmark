Part, not a section. One labeled button in several fills (primary, overlay, blur, player) and idle, pressed or disabled; not a badge or a list row.
Place it in a form, at the bottom of a modal, or in a hero. A wide button is still not a section. Do not confuse it with TextBadge or with Cell.
Styles: primary, success, secondaryOverlay, secondaryBlur, tertiary, tertiarySubtle, player, playerBlur, lightBlur, lightOverlay, highlight, outline, promo, plate, selected, white, brandOutline. Older codenames still work: kioshi = primary, makoto = secondaryOverlay, hokan and setada = tertiary, esano = tertiarySubtle, iekichi = player, honoto = highlight, ran and etose = outline, toshi = promo, dafu = plate, betane = selected, tefumi = white, eri = brandOutline.
Sizes are heights: 24, 32, 40, 46, 48, 56, 64. Codename sizes map to heights: sindel 24, cyrax 32, shinnok/kame/goro/drahmin/brant 40, kenshi 46, kabal/motaro/sybre/pest/ermak 48, sheeva 56, jax 64.
Copy one of these:
- Primary · 48 — <Button style="primary" size={48} />.
- Secondary overlay — <Button style="secondaryOverlay" size={48} />.
- Disabled — <Button style="primary" size={48} disabled />.
- With icon and dot — <Button style="secondaryOverlay" size={48} iconMode="withIcon" hasBulb />.
- Icon only — <Button style="secondaryOverlay" size={48} iconMode="onlyIcon" />.
- Loading — <Button style="primary" size={48} iconMode="withLoader" />.
- With secondary text — <Button style="primary" size={48} secondaryText="126 минут осталось" label="Продолжить" />.

## Use

`window.Ivi.Button`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Primary · 48
<Button style="primary" size={48} label="Продолжить" />

// Secondary overlay
<Button style="secondaryOverlay" size={48} label="Продолжить" />

// Pressed
<Button style="primary" size={48} state="pressed" label="Продолжить" />

// Disabled
<Button style="primary" size={48} disabled label="Продолжить" />

// With icon and dot
<Button style="secondaryOverlay" size={48} iconMode="withIcon" hasBulb label="Поиск" />

// Icon only
<Button style="secondaryOverlay" size={48} iconMode="onlyIcon" ariaLabel="Поиск" />

// Loading
<Button style="primary" size={48} iconMode="withLoader" label="Загрузка" />

// With secondary text
<Button style="primary" size={48} secondaryText="126 минут осталось" label="Продолжить" />
```

## Props

```ts
type ButtonStyle = "success" | "primary" | "secondaryOverlay" | "secondaryBlur" | "tertiary" | "tertiarySubtle" | "player" | "playerBlur" | "lightBlur" | "lightOverlay" | "highlight" | "outline" | "promo" | "plate" | "selected" | "white" | "brandOutline" | "kioshi" | "makoto" | "honoto" | "ran" | "toshi" | "dafu" | "betane" | "tefumi" | "etose" | "hokan" | "iekichi" | "setada" | "esano" | "eri";

type ButtonSize = 24 | 32 | 40 | 46 | 48 | 56 | 64 | "24" | "32" | "40" | "46" | "48" | "56" | "64" | "sindel" | "cyrax" | "shinnok" | "kabal" | "motaro" | "sybre" | "sheeva" | "jax" | "pest" | "kame" | "goro" | "ermak" | "drahmin" | "brant" | "kenshi";

type ButtonAssetSize = "xxsmall" | "xsmall" | "small" | "medium" | "large" | "xlarge" | "xxlarge";

type ButtonPadding = "empty" | "narrow" | "base";

type ButtonAlign = "left" | "center";

type ButtonProps = {
    label?: Text;
    children?: ReactNode;
    style?: ButtonStyle;
    size?: ButtonSize;
    state?: "idle" | "pressed" | "disabled";
    textAlign?: ButtonAlign;
    iconMode?: "noIcon" | "withIcon" | "onlyIcon" | "withLoader" | "onlyLoader";
    hasBulb?: boolean;
    hasBadge?: boolean;
    badgeValue?: number | string;
    secondaryText?: Text;
    icon?: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    fullWidth?: boolean;
    rounding?: "base" | "pill";
    paddingX?: ButtonPadding;
    assetSize?: ButtonAssetSize;
    leftSide?: ReactNode;
    rightSide?: ReactNode;
    hasLeftSide?: boolean;
    hasRightSide?: boolean;
    assetOnly?: boolean;
    hasExtraText?: boolean;
    ariaLabel?: Text;
    ariaPressed?: boolean;
    href?: Text;
};

type ButtonVariant = Exclude<ButtonStyle, "kioshi" | "makoto" | "hokan" | "setada" | "esano" | "iekichi" | "highlight" | "outline" | "promo" | "plate" | "selected" | "white" | "brandOutline">;

type ButtonHeight = 24 | 32 | 40 | 46 | 48 | 56 | 64;
```
