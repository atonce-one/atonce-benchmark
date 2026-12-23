Part, not a section. The compact «Рейтинг Иви» pair: a score plate, a caption and a rate button; not the whole ratings section.
RatingSection places this pair inside itself. Do not use the pair as a section, and do not confuse it with a score square that has no button.
Types: inline, prompt, large, count. Older codenames still work: samotis = inline, pirpuis = prompt, torraum = large, drossyis = count.
Styles: branded, muted. Older codenames still work: marlin and kai = branded, adrian and tad = muted.
Copy one of these:
- Plate inline — <RatingBlock type="inline" content="spectacularity" rating={9.3} />.
- Prompt to rate — <RatingBlock type="prompt" content="newRate" />.
- Large plate — <RatingBlock type="large" rating={8.7} spectacularity={8.9} rateCount={120000} />.
- Rating count — <RatingBlock type="count" content="rate" rateCount={54231} />.
- Muted plate — <RatingBlock type="inline" content="spectacularity" style="muted" rating={6.4} />.

## Use

`window.Ivi.RatingBlock`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Plate inline · samotis
<RatingBlock type="samotis" content="spectacularity" rating={9.3} />

// Prompt to rate · pirpuis
<RatingBlock type="pirpuis" content="newRate" />

// Large plate · torraum
<RatingBlock type="torraum" content="spectacularity + rate" rating={8.7} spectacularity={8.9} rateCount={120000} />

// Rating count · drossyis
<RatingBlock type="drossyis" content="rate" rateCount={54231} />

// Muted plate · adrian
<RatingBlock type="samotis" content="spectacularity" style="adrian" rating={6.4} />
```

## Props

```ts
type RatingBlockContent = 'spectacularity' | 'spectacularity + rate' | 'rate' | 'newRate';

type RatingBlockTypeCodename = 'samotis' | 'pirpuis' | 'torraum' | 'drossyis';

type RatingBlockStyleCodename = 'marlin' | 'adrian' | 'kai' | 'tad';

type RatingBlockProps = {
    content?: RatingBlockContent;
    type?: RatingBlockType;
    style?: RatingBlockStyle;
    rating?: number;
    spectacularity?: number;
    rateCount?: number;
    onRate?: () => void;
    className?: Text;
};

type RatingBlockTypeName = keyof typeof RATING_BLOCK_TYPE_CODENAME;

type RatingBlockType = RatingBlockTypeName | RatingBlockTypeCodename;

type RatingBlockStyleName = keyof typeof RATING_BLOCK_STYLE_CODENAME;

type RatingBlockStyle = RatingBlockStyleName | RatingBlockStyleCodename;
```
