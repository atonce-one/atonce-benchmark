Part, not a section. One compact tariff: price, two lines of copy and a subscription state; not the rail of tariffs.
SubscriptionPlanPicker places these in a row. Do not pick the whole row and its shared button.
Copy one of these:
- Base · selected — <SubscriptionPack status="selected" />.
- Base · unselected — <SubscriptionPack status="unselected" />.
- Sale · outlined — <SubscriptionPack outlined style="sale" status="unselected" />.
- Success · selected — <SubscriptionPack style="success" status="selected" />.
- Billing — <SubscriptionPack style="billing" status="unselected" />.
- Frozen · selected — <SubscriptionPack style="frozen" status="selected" />.
- Disabled — <SubscriptionPack style="sale" status="selected" disabled />.

## Use

`window.Ivi.SubscriptionPack`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Base · selected
<SubscriptionPack status="selected" />

// Base · unselected
<SubscriptionPack status="unselected" />

// Sale · outlined
<SubscriptionPack outlined style="sale" status="unselected" price="249 ₽" subtitle={'при оплате\n2990 ₽ ежегодно'} />

// Success · selected
<SubscriptionPack style="success" status="selected" subtitle="продлится 30 ноября" />

// Billing
<SubscriptionPack style="billing" status="unselected" subtitle="Проверь способ оплаты" />

// Frozen · selected
<SubscriptionPack style="frozen" status="selected" subtitle="Списаний не будет" />

// Pressed
<SubscriptionPack status="selected" state="pressed" />

// Disabled
<SubscriptionPack style="sale" status="selected" disabled />
```

## Props

```ts
type SubscriptionPackStyle = 'base' | 'sale' | 'success' | 'billing' | 'frozen';

type SubscriptionPackProps = {
    price?: Text;
    meta?: Text;
    subtitle?: Multiline;
    outlined?: boolean;
    style?: SubscriptionPackStyle;
    status?: 'selected' | 'unselected';
    defaultSelected?: boolean;
    state?: 'idle' | 'pressed';
    statusText?: Text;
    hasInfoBadge?: boolean;
    hasMeta?: boolean;
    hasSecondaryText?: boolean;
    onSelect?: (selected: boolean) => void;
    onInfoClick?: () => void;
    disabled?: boolean;
    className?: Text;
};
```
