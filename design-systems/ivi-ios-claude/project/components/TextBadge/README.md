Part, not a section. A tiny colored text pill for a status or label on another component; not an age icon and not a button.
It sits on a poster, in a cell or on the player. Do not confuse it with the age pictogram or with a button.
variant is the colour: success green, brand red, error red-orange, info blue, kids purple, neutral grey, dark translucent
black, plate and selected translucent white; promoText and successText are coloured text without a fill. The older
codenames still work: beirut = success, madrid = brand, hanoi = error, alexandria = info, york = kids, rome = promoText,
dublin = neutral, osaka = dark, shendi = successText, sofia = plate, rolin = selected. size klemud = small.
Copy one of these:
- Success · medium — <TextBadge variant="success" label="Новинка" />.
- Brand · large with icon — <TextBadge variant="brand" size="large" hasIcon label="Премьера" />.
- Kids · small — <TextBadge variant="kids" size="small" label="HDR" />.
- Info · glow — <TextBadge variant="info" hasShadow label="4K" />.
- Promo tab — <TextBadge appearance="promo" variant="brand" label="СЕРИАЛ ИВИ" />.
- Text · laurel — <TextBadge appearance="text" variant="success" decoration="laurel" label="8,5" />.
- Square · selected — <TextBadge variant="selected" rounding="square" label="Скоро" />.

## Use

`window.Ivi.TextBadge`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Success · medium
<TextBadge variant="success" label="Новинка" />

// Brand · large with icon
<TextBadge variant="brand" size="large" hasIcon label="Премьера" />

// Kids · small
<TextBadge variant="kids" size="small" label="HDR" />

// Info · glow
<TextBadge variant="info" hasShadow label="4K" />

// Promo tab
<TextBadge appearance="promo" variant="brand" label="СЕРИАЛ ИВИ" />

// Text · laurel
<TextBadge appearance="text" variant="success" decoration="laurel" label="8,5" />

// Square · selected
<TextBadge variant="selected" rounding="square" label="Скоро" />
```

## Props

```ts
type TextBadgeAppearance = 'solid' | 'text' | 'promo';

type TextBadgeSize = 'small' | 'klemud' | 'medium' | 'large';

type TextBadgeColor = 'success' | 'brand' | 'error' | 'info' | 'kids' | 'promoText' | 'neutral' | 'dark' | 'successText' | 'plate' | 'selected';

type TextBadgeCodename = 'beirut' | 'madrid' | 'hanoi' | 'alexandria' | 'york' | 'rome' | 'dublin' | 'osaka' | 'shendi' | 'sofia' | 'rolin';

type TextBadgeVariant = TextBadgeColor | TextBadgeCodename;

type TextBadgeProps = {
    appearance?: TextBadgeAppearance;
    decoration?: 'none' | 'laurel';
    icon?: ReactNode;
    label?: Text;
    children?: ReactNode;
    size?: TextBadgeSize;
    variant?: TextBadgeVariant;
    hasShadow?: boolean;
    hasIcon?: boolean;
    className?: Text;
    rounding?: 'base' | 'square';
    paddingX?: 'base' | 'narrow';
};
```
