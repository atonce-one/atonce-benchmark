Section. One person's hero: a large round photo beside the name and role, across the width; not a row of many people.
Stands once at the top of a person page. Do not confuse it with the narrow Actors card or with the CastAndCrew shelf.
Copy one of these:
- Default — <ActorHeader />.
- Without role — <ActorHeader role="" />.

## Use

`window.Ivi.ActorHeader`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<ActorHeader />

// Russian name
<ActorHeader name="Ирина Старшенбаум" role="Актриса" />

// Long role
<ActorHeader name="Илья Ермолов" role="Режиссёр, сценарист, продюсер" />

// Without role
<ActorHeader name="Сергей Гилёв" role="" />
```

## Props

```ts
type ActorHeaderProps = {
    name?: Text;
    role?: Text;
    imageSrc?: ImagePath;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};
```
