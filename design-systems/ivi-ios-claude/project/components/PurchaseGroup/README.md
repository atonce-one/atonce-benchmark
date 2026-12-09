Section. A buy or rent heading over two quality-and-price cards; not a subscription tariff and not one poster.
Two of these make the purchase screen. Do not replace the pair with SubscriptionPack.
Copy one of these:
- Buy — <PurchaseGroup />.
- Rent — <PurchaseGroup icon="rent" title="Аренда" subtitle="30 дней для начала просмотра, и 48 часов, чтобы его завершить" options={[{ title: 'Full HD', caption: '5.1', price: '249 ₽' }, { title: 'SD', price: '149 ₽' }]} />.

## Use

`window.Ivi.PurchaseGroup`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Buy
<PurchaseGroup />

// Rent
(
            <PurchaseGroup
                icon="rent"
                title="Аренда"
                subtitle="30 дней для начала просмотра, и 48 часов, чтобы его завершить"
                options={rentOptions}
            />
        )
```

## Props

```ts
type PurchaseOption = {
    title: Text;
    caption?: Text;
    price: Text;
};

type PurchaseGroupProps = {
    title?: Text;
    subtitle?: Multiline;
    icon?: 'purchase' | 'rent';
    options?: PurchaseOption[];
};
```
