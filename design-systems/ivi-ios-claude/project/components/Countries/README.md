Part, not a section. One square country-flag tile; not a text filter row.
Sits in a country grid inside filters. Do not confuse it with the countries row in DropdownFilters.
Any country code is this block. Copy:
- Russia — <Countries country="rus" />.
- Disabled — <Countries country="ita" enabled={false} />.

## Use

`window.Ivi.Countries`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Russia
<Countries country="rus" />

// USA
<Countries country="usa" />

// Clickable
<Countries country="fra" onClick={() => undefined} />

// Disabled
<Countries country="ita" enabled={false} onClick={() => undefined} />
```

## Props

```ts
type CountryCode =
    | 'can'
    | 'deu'
    | 'esp'
    | 'fra'
    | 'gbr'
    | 'ita'
    | 'kaz'
    | 'rus'
    | 'turk'
    | 'ukr'
    | 'usa'
    | 'usr'
    | 'uzb'
    | 'aze'
    | 'arm'
    | 'bel'
    | 'geo'
    | 'kyr'
    | 'mol'
    | 'taj'
    | 'tur';

type CountriesProps = {
    country: CountryCode;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};
```
