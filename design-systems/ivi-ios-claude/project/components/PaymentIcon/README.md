Part, not a section. A payment glyph (card, gift, discount, purchase history); not a subscription-benefit icon and not a quality mark.
Sits in payment methods and purchase history. Do not confuse it with AdvantageIcon or with an HD or 4K mark.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Card · 20 — <PaymentIcon name="card" size={20} />.
- Default size · 16 — <PaymentIcon name="history" />.
- Tinted · tertiary — <PaymentIcon name="qr_code" size={32} color="currentColor" className="text-icon-base-tertiary" />.

## Use

`window.Ivi.PaymentIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Card · 20
<PaymentIcon name="card" size={20} />

// Gift · 20
<PaymentIcon name="gift" size={20} />

// Default size · 16
<PaymentIcon name="history" />

// Tinted · tertiary
<PaymentIcon name="qr_code" size={32} color="currentColor" className="text-icon-base-tertiary" />
```

## Props

```ts
type PaymentName = "card" | "card_add" | "discount" | "free_traffic" | "gift" | "history" | "history_fill" | "money_questions" | "payment" | "qr_code" | "rent" | "sale" | "security" | "show_all";

type PaymentIconSize = 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;

type PaymentIconProps = {
    color?: Color;
    name: PaymentName;
    size?: PaymentIconSize;
    className?: Text;
};
```
