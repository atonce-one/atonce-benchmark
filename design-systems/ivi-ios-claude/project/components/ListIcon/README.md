Part, not a section. A document glyph for an agreement or an invoice; not a general interface icon.
Sits in a list of legal documents. Do not confuse it with DefaultIcon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Agreement · 16 — <ListIcon name="agreement" />.
- Invoice lira · 32 — <ListIcon name="invoice_lira" size={32} />.
- Tinted · tertiary — <ListIcon name="invoice" size={32} color="currentColor" className="text-icon-base-tertiary" />.

## Use

`window.Ivi.ListIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Agreement · 16
<ListIcon name="agreement" />

// Invoice · 16
<ListIcon name="invoice" />

// Invoice lira · 32
<ListIcon name="invoice_lira" size={32} />

// Tinted · tertiary
<ListIcon name="invoice" size={32} color="currentColor" className="text-icon-base-tertiary" />
```

## Props

```ts
type ListName = "agreement" | "invoice" | "invoice_lira";

type ListIconSize = 16 | 20 | 32 | 40 | 56;

type ListIconProps = {
    name: ListName;
    size?: ListIconSize;
    className?: Text;
    color?: Color;
};
```
